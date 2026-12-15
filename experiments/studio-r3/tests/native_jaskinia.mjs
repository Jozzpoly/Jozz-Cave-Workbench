// Studio R3: direct authoring of an emitter cause in the real native Jaskinia shell.
import assert from 'node:assert/strict';
import http from 'node:http';
import {readFileSync} from 'node:fs';
import {chromium} from 'playwright';

const html=readFileSync('dist/jaskinia-web.html','utf8');
assert(html.includes('StudioR2Model')&&html.includes('Studio R3 · Świat i emiter'),'R3 is absent from the real compiled Jaskinia');
const server=http.createServer((_req,res)=>{res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(html);});
await new Promise((resolve,reject)=>server.listen(0,'127.0.0.1',e=>e?reject(e):resolve()));
const address='http://127.0.0.1:'+server.address().port+'/';
const browser=await chromium.launch({headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader']});
const context=await browser.newContext({viewport:{width:1440,height:900}});
const page=await context.newPage();
const errors=[];
page.on('pageerror',e=>errors.push(String(e)));
const waitFor=async(fn,arg)=>page.waitForFunction(fn,arg,{timeout:15000});
const activate=async(shell)=>shell.evaluate(el=>el.dispatchEvent(new PointerEvent('pointerdown',{button:0,bubbles:true,cancelable:true,pointerType:'mouse'})));
try{
  await page.goto(address,{waitUntil:'domcontentloaded',timeout:30000});
  await waitFor(()=>!!window.Jaskinia?.ext?.open&&!!document.querySelector('section.win'));
  await page.evaluate(()=>window.Jaskinia.ext.open('studio-r2-source',{fresh:true,w:.49,h:.7}));
  const source=page.locator('[data-studio-r2="source"]');
  await source.waitFor({state:'visible'});
  await source.getByRole('button',{name:'Otwórz żywy świat'}).click();
  const world=page.locator('[data-studio-r2="world"]');
  await world.waitFor({state:'visible'});
  assert.equal(await world.getAttribute('data-studio-r3'),'emitter-authoring');
  const sourceShell=page.locator('section.win[data-type="studio-r2-source"]');
  const worldShell=page.locator('section.win[data-type="studio-r2-world"]');
  // Separate the two native Jaskinia windows enough to keep both canvases independently reachable.
  const header=await worldShell.locator('header.whead').boundingBox();
  if(header){
    const x=header.x+header.width*.5,y=header.y+Math.min(12,header.height*.4);
    await page.mouse.move(x,y);await page.mouse.down();await page.mouse.move(x+300,y+6,{steps:12});await page.mouse.up();
  }
  const canvas=world.locator('canvas[aria-label^="Żywy świat:"]');
  await canvas.waitFor({state:'visible'});
  const box=await canvas.boundingBox();
  assert(box&&box.width>240,'world canvas is not a usable native view');
  const width=await canvas.evaluate(c=>c.width);
  const height=await canvas.evaluate(c=>c.height);
  const screenPoint=(nx,ny)=>({x:box.x+nx*box.width,y:box.y+ny*box.height});
  const offsetX=Number(await world.getAttribute('data-emitter-offset-x'));
  const offsetY=Number(await world.getAttribute('data-emitter-offset-y'));
  const anchorX=Number(await world.getAttribute('data-emitter-anchor-x'));
  const anchorY=Number(await world.getAttribute('data-emitter-anchor-y'));
  const directionX=Number(await world.getAttribute('data-emitter-direction-x'));
  const directionY=Number(await world.getAttribute('data-emitter-direction-y'));
  const autoBefore=await world.getAttribute('data-world-auto');
  // Stabilize only the moving reference while authoring; the world clock and particles must keep moving.
  const timeBeforeGesture=Number(await world.getAttribute('data-sim-ms'));
  const emittedBeforeGesture=Number(await world.getAttribute('data-emitted'));

  const anchor=screenPoint(anchorX,anchorY);
  const anchorHit=await page.evaluate(({x,y})=>{
    const canvas=[...document.querySelectorAll('canvas')].find(el=>el.getAttribute('aria-label')?.startsWith('Żywy świat:'));
    const target=document.elementFromPoint(x,y);
    const rect=canvas?.getBoundingClientRect();
    return {insideCanvas:!!canvas&&(target===canvas||canvas.contains(target)),target:target?`${target.tagName}.${String(target.className||'').slice(0,80)}`:null,rect:rect?{x:rect.x,y:rect.y,width:rect.width,height:rect.height}:null};
  },anchor);
  assert(anchorHit.insideCanvas,'emitter handle coordinate was covered or outside canvas: '+JSON.stringify(anchorHit));
  const anchorTarget={x:anchor.x+52,y:anchor.y-18};
  await page.mouse.move(anchor.x,anchor.y);await page.mouse.down();
  const shipAtPointerDown=await world.evaluate(el=>({x:Number(el.dataset.emitterAnchorX)-Number(el.dataset.emitterOffsetX),y:Number(el.dataset.emitterAnchorY)-Number(el.dataset.emitterOffsetY)}));
  await page.waitForTimeout(220);
  const editingAfterDown=await world.getAttribute('data-emitter-editing');
  assert.equal(editingAfterDown,'true','pointerdown did not start an emitter gesture: '+JSON.stringify({anchor,anchorHit,emitter:{x:anchorX,y:anchorY},offset:{x:offsetX,y:offsetY}}));
  assert(Number(await world.getAttribute('data-sim-ms'))>timeBeforeGesture,'world time must advance during emitter authoring');
  assert(Number(await world.getAttribute('data-emitted'))>emittedBeforeGesture,'particles must continue emitting during emitter authoring');
  const shipDuringGesture={x:Number(await world.getAttribute('data-emitter-anchor-x'))-Number(await world.getAttribute('data-emitter-offset-x')),y:Number(await world.getAttribute('data-emitter-anchor-y'))-Number(await world.getAttribute('data-emitter-offset-y'))};
  assert(Math.abs(shipDuringGesture.x-shipAtPointerDown.x)<1e-6&&Math.abs(shipDuringGesture.y-shipAtPointerDown.y)<1e-6,'only the reference object should stabilize during the gesture');
  await page.mouse.move(anchorTarget.x,anchorTarget.y,{steps:8});await page.mouse.up();
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterHistoryUndo==='true');
  await waitFor(({x})=>Math.abs(Number(document.querySelector('[data-studio-r2="world"]')?.dataset.emitterOffsetX)-x)>.035,{x:offsetX});
  const movedOffsetX=Number(await world.getAttribute('data-emitter-offset-x'));
  const movedOffsetY=Number(await world.getAttribute('data-emitter-offset-y'));
  assert(Number(await world.getAttribute('data-sim-ms'))>timeBeforeGesture,'world clock advanced during the anchor gesture');
  assert(movedOffsetX>offsetX+.035,'dragging the anchor did not change its local X offset');
  assert(movedOffsetY<offsetY-.005,'dragging the anchor did not change its local Y offset');
  assert.equal(await world.getAttribute('data-emitter-history-undo'),'true','one completed pointer gesture must create one undo unit');
  assert.equal(await world.getAttribute('data-world-auto'),autoBefore,'editing emitter relation must not take over ship control');
  await world.getByRole('button',{name:'Cofnij gest'}).click();
  await waitFor(({x,y})=>Math.abs(Number(document.querySelector('[data-studio-r2="world"]')?.dataset.emitterOffsetX)-x)<1e-6&&Math.abs(Number(document.querySelector('[data-studio-r2="world"]')?.dataset.emitterOffsetY)-y)<1e-6,{x:offsetX,y:offsetY});
  await world.getByRole('button',{name:'Ponów gest'}).click();
  await waitFor(({x})=>Math.abs(Number(document.querySelector('[data-studio-r2="world"]')?.dataset.emitterOffsetX)-x)<1e-6,{x:movedOffsetX});
  // The arrow tip is a separate direct-manipulation target; the ship itself remains a third gesture.
  const ax=Number(await world.getAttribute('data-emitter-anchor-x'));
  const ay=Number(await world.getAttribute('data-emitter-anchor-y'));
  const dx=Number(await world.getAttribute('data-emitter-direction-x'));
  const dy=Number(await world.getAttribute('data-emitter-direction-y'));
  const tip=screenPoint(ax+dx*72/width,ay+dy*72/height);
  const tipTarget={x:tip.x+58,y:tip.y-44};
  await page.mouse.move(tip.x,tip.y);await page.mouse.down();
  await page.mouse.move(tipTarget.x,tipTarget.y,{steps:8});await page.mouse.up();
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterHistoryUndo==='true');
  await waitFor(()=>Number(document.querySelector('[data-studio-r2="world"]')?.dataset.emitterDirectionX)>.55);
  const aimedX=Number(await world.getAttribute('data-emitter-direction-x'));
  const aimedY=Number(await world.getAttribute('data-emitter-direction-y'));
  assert(aimedX>.55&&aimedY<.5,'direction handle did not change the emission vector');
  await world.getByRole('button',{name:'Cofnij gest'}).click();
  await waitFor(({x,y})=>Math.abs(Number(document.querySelector('[data-studio-r2="world"]')?.dataset.emitterDirectionX)-x)<1e-6&&Math.abs(Number(document.querySelector('[data-studio-r2="world"]')?.dataset.emitterDirectionY)-y)<1e-6,{x:dx,y:dy});
  // Automatic ship motion resumes after the relation gesture without pausing the living world.
  await waitFor(({x,y})=>{const el=document.querySelector('[data-studio-r2="world"]');const sx=Number(el?.dataset.emitterAnchorX)-Number(el?.dataset.emitterOffsetX);const sy=Number(el?.dataset.emitterAnchorY)-Number(el?.dataset.emitterOffsetY);return Math.abs(sx-x)+Math.abs(sy-y)>.0001;},{x:shipAtPointerDown.x,y:shipAtPointerDown.y});

  // R3c A/B: the numeric inspector edits the same relation while the world remains alive.
  const inspectorX=world.locator('[data-r3-inspector="offset-x"]');
  const oldOffsetX=Number(await world.getAttribute('data-emitter-offset-x'));
  const inspectorTime=Number(await world.getAttribute('data-sim-ms'));
  await inspectorX.fill((oldOffsetX+.12).toFixed(3));
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterEditing==='true');
  const shipAtInspectorStart=await world.evaluate(el=>({x:Number(el.dataset.emitterAnchorX)-Number(el.dataset.emitterOffsetX),y:Number(el.dataset.emitterAnchorY)-Number(el.dataset.emitterOffsetY)}));
  const timeAtInspectorStart=Number(await world.getAttribute('data-sim-ms'));
  await waitFor(t=>Number(document.querySelector('[data-studio-r2="world"]')?.dataset.simMs)>t+80,timeAtInspectorStart);
  const shipDuringInspector=await world.evaluate(el=>({x:Number(el.dataset.emitterAnchorX)-Number(el.dataset.emitterOffsetX),y:Number(el.dataset.emitterAnchorY)-Number(el.dataset.emitterOffsetY)}));
  assert(Number(await world.getAttribute('data-sim-ms'))>inspectorTime,'numeric inspector did not leave the world clock running');
  assert(Math.abs(shipDuringInspector.x-shipAtInspectorStart.x)<1e-6&&Math.abs(shipDuringInspector.y-shipAtInspectorStart.y)<1e-6,'numeric inspector must stabilize only the reference object');
  await world.getByRole('button',{name:'Zastosuj inspektor'}).click();
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterEditing==='false');
  const inspectedOffsetX=Number(await world.getAttribute('data-emitter-offset-x'));
  assert(Math.abs(inspectedOffsetX-(oldOffsetX+.12))<.002,'numeric inspector did not apply the requested anchor offset');
  assert.equal(await world.getAttribute('data-emitter-history-undo'),'true','inspector apply must create one undo unit');
  await world.getByRole('button',{name:'Cofnij gest'}).click();
  await waitFor(({x})=>Math.abs(Number(document.querySelector('[data-studio-r2="world"]')?.dataset.emitterOffsetX)-x)<1e-6,{x:oldOffsetX});

  // R3d: an incomplete or zero-length inspector draft must be cancellable, never committable.
  const inspectorDirX=world.locator('[data-r3-inspector="direction-x"]');
  const inspectorDirY=world.locator('[data-r3-inspector="direction-y"]');
  const applyInspector=world.getByRole('button',{name:'Zastosuj inspektor'});
  const cancelInspector=world.getByRole('button',{name:'Anuluj edycję'});
  const inspectorStatus=world.locator('[data-r3-inspector-status]');
  const relationBeforeInvalid=await world.evaluate(el=>({
    x:Number(el.dataset.emitterOffsetX),y:Number(el.dataset.emitterOffsetY),
    dx:Number(el.dataset.emitterDirectionX),dy:Number(el.dataset.emitterDirectionY)
  }));
  await inspectorDirX.fill('');
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterEditing==='true');
  assert.equal(await applyInspector.isDisabled(),true,'empty inspector field must block commit');
  assert.equal(await cancelInspector.isDisabled(),false,'invalid draft must remain cancellable');
  assert((await inspectorStatus.textContent()).includes('Uzupełnij wszystkie cztery pola.'),'empty field must explain the validation error');
  await cancelInspector.click();
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterEditing==='false');
  const afterEmptyCancel=await world.evaluate(el=>({
    x:Number(el.dataset.emitterOffsetX),y:Number(el.dataset.emitterOffsetY),
    dx:Number(el.dataset.emitterDirectionX),dy:Number(el.dataset.emitterDirectionY)
  }));
  assert.deepEqual(afterEmptyCancel,relationBeforeInvalid,'cancelling an incomplete draft must restore the relation');

  await inspectorDirX.fill('0');
  await inspectorDirY.fill('0');
  await waitFor(()=>document.querySelector('[data-r3-inspector-status]')?.textContent.includes('Wektor kierunku nie może być zerowy.'));
  assert.equal(await applyInspector.isDisabled(),true,'zero direction vector must block commit');
  await cancelInspector.click();
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterEditing==='false');

  // Transaction ownership is symmetric: closing a non-owner view must preserve the owner's draft.
  const offsetBeforeClose=Number(await world.getAttribute('data-emitter-offset-x'));
  const ownerDraftOffset=offsetBeforeClose+.07;
  const ownerShell=worldShell.first();
  await inspectorX.fill(ownerDraftOffset.toFixed(3));
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterEditing==='true');
  // The host normally reuses a window of the same type; request a fresh second view explicitly.
  await page.evaluate(()=>window.Jaskinia.ext.open('studio-r2-world',{fresh:true,w:.46,h:.7}));
  await waitFor(()=>document.querySelectorAll('section.win[data-type="studio-r2-world"]').length===2);
  const worldViews=page.locator('[data-studio-r2="world"]');
  const secondWorld=worldViews.nth(1);
  const secondInspectorX=secondWorld.locator('[data-r3-inspector="offset-x"]');
  await secondInspectorX.waitFor({state:'visible'});
  assert.equal(await secondInspectorX.isDisabled(),true,'a second view must not take ownership of another view\'s open transaction');

  // Dispose the non-owner first. The original owner must keep its draft and retain the Apply/Cancel controls.
  const nonOwnerShell=worldShell.nth(1);
  await nonOwnerShell.evaluate(el=>{
    const button=el.querySelector('button.b-x');
    if(!button)throw new Error('non-owner world window has no native close control');
    button.click();
  });
  await waitFor(()=>document.querySelectorAll('section.win[data-type="studio-r2-world"]').length===1);
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterEditing==='true');
  const afterNonOwnerClose=Number(await world.getAttribute('data-emitter-offset-x'));
  assert(Math.abs(afterNonOwnerClose-ownerDraftOffset)<.002,'disposing a non-owner view must preserve the owner\'s active draft');
  assert.equal(await inspectorX.isDisabled(),false,'the owner view must retain inspector control after non-owner disposal');

  // Recreate the second view, then dispose the actual owner. This time the shared draft must be cancelled.
  await page.evaluate(()=>window.Jaskinia.ext.open('studio-r2-world',{fresh:true,w:.46,h:.7}));
  await waitFor(()=>document.querySelectorAll('section.win[data-type="studio-r2-world"]').length===2);
  const secondAfterReopen=worldViews.nth(1).locator('[data-r3-inspector="offset-x"]');
  await secondAfterReopen.waitFor({state:'visible'});
  assert.equal(await secondAfterReopen.isDisabled(),true,'a newly opened view must not take over the owner\'s active draft');
  await ownerShell.evaluate(el=>{
    const button=el.querySelector('button.b-x');
    if(!button)throw new Error('owner world window has no native close control');
    button.click();
  });
  await waitFor(()=>document.querySelectorAll('section.win[data-type="studio-r2-world"]').length===1);
  const remainingWorld=worldViews.first();
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.emitterEditing==='false');
  const restoredAfterClose=Number(await remainingWorld.getAttribute('data-emitter-offset-x'));
  assert(Math.abs(restoredAfterClose-offsetBeforeClose)<1e-6,'disposing the owning view must cancel its unfinished inspector transaction');
  assert.equal(await remainingWorld.locator('[data-r3-inspector="offset-x"]').isDisabled(),false,'the remaining view must regain inspector ownership');

  // Snapshot-at-emission pins only source identity. Editing the image must not change existing snapshot particles.
  await world.getByRole('button',{name:'Wyczyść ślad'}).click();
  const binding=world.getByLabel('Zachowanie istniejących emisji');
  await binding.selectOption('snapshot');
  await waitFor(()=>Number(document.querySelector('[data-studio-r2="world"]')?.dataset.snapshotParticles)>=5);
  await world.getByRole('button',{name:'Pauza świata'}).click();
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.worldPaused==='true');
  const beforeSnapshotBitmap=await canvas.evaluate(c=>c.toDataURL('image/png'));
  const pausedAt=Number(await world.getAttribute('data-sim-ms'));
  const snapshotCount=Number(await world.getAttribute('data-snapshot-particles'));
  assert(snapshotCount>=5,'snapshot mode did not tag emitted particles with a source revision');
  assert.equal(Number(await world.getAttribute('data-live-particles')),0,'particles emitted in snapshot mode must not be live-bound');
  await activate(sourceShell);
  const sourceCanvas=source.locator('canvas[aria-label="Rysuj wybraną klatkę ręcznie"]');
  let sourceBox=await sourceCanvas.boundingBox();
  assert(sourceBox&&sourceBox.width>100,'source editor is not visible for the cross-view edit');
  const sourcePixel=async(ix,iy)=>({x:sourceBox.x+(ix+.5)/24*sourceBox.width,y:sourceBox.y+(iy+.5)/32*sourceBox.height});
  let pixel=await sourcePixel(12,11);
  const visibleTarget=await page.evaluate(([x,y])=>document.elementFromPoint(x,y)?.closest('[data-studio-r2]')?.dataset.studioR2||null,[pixel.x,pixel.y]);
  assert.equal(visibleTarget,'source','the native source canvas is covered');
  await sourceCanvas.scrollIntoViewIfNeeded();
  sourceBox=await sourceCanvas.boundingBox();
  pixel=await sourcePixel(12,11);
  await page.mouse.click(pixel.x,pixel.y);
  await waitFor(()=>document.querySelector('[data-studio-r2="source"]')?.dataset.sourceRev==='1');
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.sourceRev==='1');
  assert.equal(Number(await world.getAttribute('data-snapshot-particles')),snapshotCount,'source edit changed the snapshot particle population');
  const afterSnapshotBitmap=await canvas.evaluate(c=>c.toDataURL('image/png'));
  assert.equal(afterSnapshotBitmap,beforeSnapshotBitmap,'snapshot-at-emission particles changed after their source was edited');
  assert.equal(Number(await world.getAttribute('data-sim-ms')),pausedAt,'editing source did not advance paused world time');

  // Closing a viewport must not discard the old source revision needed by snapshot particles.
  const windowsBeforeClose=await page.locator('section.win').evaluateAll(els=>els.map(el=>({
    id:el.dataset.id,type:el.dataset.type,title:el.querySelector('.wtype')?.innerText,
    views:[...el.querySelectorAll('[data-studio-r2]')].map(v=>v.dataset.studioR2)
  })));
  const closeTarget=worldShell.first();
  assert.equal(await closeTarget.count(),1,'expected exactly one world window before closing the viewport: '+JSON.stringify(windowsBeforeClose));
  console.log('R3d close target',JSON.stringify({
    id:await closeTarget.getAttribute('data-id'),
    type:await closeTarget.getAttribute('data-type'),
    closeButtons:await closeTarget.locator('button.b-x').count(),
    windows:windowsBeforeClose
  }));
  // This is a lifecycle test, not a pointer-hit test: activate the real shell close control
  // directly so an overlapping sibling window/menu cannot intercept the mouse coordinate.
  await closeTarget.evaluate(el=>{
    const button=el.querySelector('button.b-x');
    if(!button)throw new Error('world window has no native close control');
    button.click();
  });
  await page.waitForTimeout(250);
  const windowsAfterClose=await page.locator('section.win').evaluateAll(els=>els.map(el=>({
    id:el.dataset.id,type:el.dataset.type,title:el.querySelector('.wtype')?.innerText,
    views:[...el.querySelectorAll('[data-studio-r2]')].map(v=>v.dataset.studioR2)
  })));
  console.log('R3d windows after close',JSON.stringify(windowsAfterClose));
  await waitFor(()=>!document.querySelector('section.win[data-type="studio-r2-world"]'));
  await source.getByRole('button',{name:'Otwórz żywy świat'}).click({force:true});
  await world.waitFor({state:'visible'});
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.worldPaused==='true');
  const reopenedBitmap=await canvas.evaluate(c=>c.toDataURL('image/png'));
  assert.equal(reopenedBitmap,afterSnapshotBitmap,'reopening a world view lost snapshot source revisions');
  assert.equal(Number(await world.getAttribute('data-snapshot-particles')),snapshotCount,'reopening changed snapshot particle identities');
  assert.equal(Number(await world.getAttribute('data-sim-ms')),pausedAt,'reopening changed paused world time');

  // Live binding is the other explicit interpretation: future emissions follow the revised source.
  await activate(worldShell);
  await binding.selectOption('live');
  await world.getByRole('button',{name:'Wznów świat'}).click();
  await waitFor(()=>Number(document.querySelector('[data-studio-r2="world"]')?.dataset.liveParticles)>=5);
  await world.getByRole('button',{name:'Pauza świata'}).click();
  await waitFor(()=>document.querySelector('[data-studio-r2="world"]')?.dataset.worldPaused==='true');
  const beforeLiveBitmap=await canvas.evaluate(c=>c.toDataURL('image/png'));
  const liveCount=Number(await world.getAttribute('data-live-particles'));
  assert(liveCount>=5,'live mode did not produce live-bound particles');
  await activate(sourceShell);
  // Change the same visible pixel in every source frame so at least one current
  // live-bound particle must sample the revised pixel, independent of its age.
  for(let frame=1;frame<=4;frame++){
    await source.getByRole('button',{name:String(frame),exact:true}).click();
    await source.locator('.r2-palette button').nth(4).click();
    sourceBox=await sourceCanvas.boundingBox();
    pixel=await sourcePixel(12,11);
    await page.mouse.click(pixel.x,pixel.y);
    const expectedRevision=String(frame+1);
    await waitFor(rev=>document.querySelector('[data-studio-r2="source"]')?.dataset.sourceRev===rev,expectedRevision);
    await waitFor(rev=>document.querySelector('[data-studio-r2="world"]')?.dataset.sourceRev===rev,expectedRevision);
  }
  const afterLiveBitmap=await canvas.evaluate(c=>c.toDataURL('image/png'));
  assert.notEqual(afterLiveBitmap,beforeLiveBitmap,'live-bound particles failed to reflect a source revision while the world was paused');
  assert(Number(await world.getAttribute('data-snapshot-particles'))>0,'old snapshot particles must coexist with newly live-bound particles');
  assert.equal(await world.getAttribute('data-binding-mode'),'live');
  assert.equal(errors.length,0,'Browser errors: '+errors.join(' | '));
  await page.screenshot({path:'studio-r3-native-pass.png',fullPage:true});
  console.log('PASS Studio R3d native: direct handles and inspector parity, validation/cancel, cross-view transaction ownership, LIVE vs SNAPSHOT semantics');
}catch(error){
  try{await page.screenshot({path:'studio-r3-native-failure.png',fullPage:true});}catch{}
  console.error('Studio R3 native FAIL:',String(error),'browser errors:',errors);
  throw error;
}finally{
  await context.close();await browser.close();await new Promise(resolve=>server.close(resolve));
}
