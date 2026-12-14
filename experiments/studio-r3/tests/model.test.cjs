'use strict';
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../../../src/jaskinia/59c-studio-r2-model.js'),'utf8');
const context=vm.createContext({});
vm.runInContext(source,context);
const M=vm.runInContext('StudioR2Model',context);

const world=M.world();

const referenceWorld=M.world();
referenceWorld.tick(1000);
const beforeReferenceGesture=referenceWorld.snap();
referenceWorld.beginEmitterGesture();
referenceWorld.tick(100);
const duringReferenceGesture=referenceWorld.snap();
assert.equal(duringReferenceGesture.timeMs,beforeReferenceGesture.timeMs+100,'world clock must keep advancing during emitter authoring');
assert(duringReferenceGesture.created>beforeReferenceGesture.created,'new particles must keep emitting while the reference is stabilized');
assert.deepEqual(JSON.parse(JSON.stringify(duringReferenceGesture.ship)),JSON.parse(JSON.stringify(beforeReferenceGesture.ship)),'only the moving reference object is stabilized during the gesture');
referenceWorld.updateEmitterGesture({offset:{x:.12,y:.09}});
referenceWorld.commitEmitterGesture();
referenceWorld.tick(100);
const afterReferenceGesture=referenceWorld.snap();
assert(afterReferenceGesture.ship.x!==duringReferenceGesture.ship.x||afterReferenceGesture.ship.y!==duringReferenceGesture.ship.y,'automatic reference motion must resume after commit');
assert(afterReferenceGesture.timeMs>duringReferenceGesture.timeMs,'world clock must continue after commit');

let s=world.snap();
assert.deepEqual(JSON.parse(JSON.stringify(s.emitter.offset)),{x:0,y:.06});
assert.deepEqual(JSON.parse(JSON.stringify(s.emitter.direction)),{x:0,y:1});
assert.equal(s.bindingMode,'live');
assert.equal(s.emitterHistory.canUndo,false);
assert.equal(world.updateEmitterGesture({offset:{x:.2,y:.1}}),false,'a gesture cannot change emitter before begin');

assert.equal(world.beginEmitterGesture(),true);
assert.equal(world.updateEmitterGesture({offset:{x:.2,y:-.1}}),true);
assert.equal(world.commitEmitterGesture(),true);
s=world.snap();
assert(Math.abs(s.emitter.offset.x-.2)<1e-9);
assert(Math.abs(s.emitter.offset.y+.1)<1e-9);
assert.equal(s.emitterHistory.canUndo,true);
const authoredAnchor=JSON.parse(JSON.stringify(s.emitter.offset));

assert.equal(world.undoEmitter(),true);
s=world.snap();
assert.deepEqual(JSON.parse(JSON.stringify(s.emitter.offset)),{x:0,y:.06});
assert.equal(s.emitterHistory.canRedo,true);
assert.equal(world.redoEmitter(),true);
assert.deepEqual(JSON.parse(JSON.stringify(world.snap().emitter.offset)),authoredAnchor);

world.beginEmitterGesture();
world.updateEmitterGesture({direction:{x:1,y:0}});
world.commitEmitterGesture();
s=world.snap();
assert(Math.abs(s.emitter.direction.x-1)<1e-9);
assert(Math.abs(s.emitter.direction.y)<1e-9);
world.undoEmitter();
assert(Math.abs(world.snap().emitter.direction.x)<1e-9);
assert(Math.abs(world.snap().emitter.direction.y-1)<1e-9);
world.redoEmitter();
assert(Math.abs(world.snap().emitter.direction.x-1)<1e-9);

const beforeCancel=JSON.parse(JSON.stringify(world.snap().emitter));
world.beginEmitterGesture();
world.updateEmitterGesture({offset:{x:-.4,y:.4}});
assert.equal(world.cancelEmitterGesture(),true);
assert.deepEqual(JSON.parse(JSON.stringify(world.snap().emitter)),beforeCancel,'cancel restores the entire gesture');
assert.equal(world.snap().emitterHistory.canRedo,false,'a cancelled gesture must not create redo');

world.beginEmitterGesture();
assert.throws(()=>world.updateEmitterGesture({direction:{x:0,y:0}}),/zerowy/);
world.cancelEmitterGesture();
assert.throws(()=>world.setBindingMode('blend'),/tryb/);
assert.throws(()=>world.setSourceRevision(-1),/rewizja/);

// Snapshot-at-emission pins only source identity. Live-bound particles follow the newest source revision.
world.clear();
world.setSourceRevision(7);
world.setBindingMode('snapshot');
world.tick(76);
s=world.snap();
assert.equal(s.particles.length,1);
assert.equal(s.particles[0].sourceRevision,7);
world.setSourceRevision(8);
world.tick(76);
s=world.snap();
assert.equal(s.particles[0].sourceRevision,7,'an emitted snapshot must keep its source revision');
assert.equal(s.particles[1].sourceRevision,8,'a later snapshot must capture the later source revision');
world.setBindingMode('live');
world.setSourceRevision(9);
world.tick(76);
s=world.snap();
assert.equal(s.particles[2].sourceRevision,null,'live-bound particles do not pin a source revision');
assert.equal(JSON.stringify(s.particles.map(p=>p.sourceRevision)),JSON.stringify([7,8,null]));
assert.equal(s.bindingMode,'live','changing the mode affects future emissions, not old particles');
assert.equal(s.sourceRevision,9);

// A gesture and source binding do not reset the independent simulation clock or emitted history.
const beforeGesture={timeMs:s.timeMs,created:s.created,particles:s.particles.map(p=>p.id)};
world.beginEmitterGesture();
world.updateEmitterGesture({offset:{x:.3,y:0}});
world.commitEmitterGesture();
const afterGesture=world.snap();
assert.equal(afterGesture.timeMs,beforeGesture.timeMs);
assert.equal(afterGesture.created,beforeGesture.created);
assert.deepEqual(afterGesture.particles.map(p=>p.id),beforeGesture.particles);
world.pause(true);
world.tick(500);
assert.equal(world.snap().timeMs,beforeGesture.timeMs);
console.log('PASS Studio R3 model: emitter anchor/direction transactions, undo/redo/cancel, independent source identity, live vs snapshot emission semantics');
