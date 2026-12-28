# Local Three.js rig

The supplied viewer is self-contained and needs WebGL 2. For editable animation copy the rig directory to the project. Use a local server or bundle the files into an offline page. Map the bare module specifier `three` to `./lib/three.module.min.js`. Import Three.js as `T` and the named export `RoundedBoxGeometry` from `./lib/RoundedBoxGeometry.js`. Concatenate the following sources in a shared scope, then append the shot driver.

1. studio.js sets up a 16:9 renderer, stylized outlines, lighting, shadows and the depth pass. A URL query of `?w=1920` sets the width.
2. detail.js supplies glove geometry.
3. cast.js implements articulated limbs and facial expressions.
4. kit.js creates Kit and provides the pose helpers.
5. actors.js adds Mina and Basile.
6. props.js creates the key, fish and float.

The bundled Three.js license belongs with redistributions. The source uses procedural meshes and does not fetch external assets.

## Pose example

```js
function shot(frame) {
  const t = frame / 24
  clearStage()
  screen.visible = false
  bg.visible = false
  world.background = studioBg
  show(kit, t, 0, 0, .22, {
    left: [-.54, 1.08 + .04 * Math.cos(3*t), .36],
    right: [.34, .69, .02],
    turn: -.15 + .08 * Math.sin(t*2),
    brow: .56,
    shock: .3
  })
  attach(inventory.key, kit, 0, 0, .103, .035, 1.14, .24)
  look(V(0,1.16,4.1), V(0,.94,0), 30, 2)
  render3(t)
  return R.domElement
}
```

Coordinates use Y up, the front of a neutral actor faces positive Z. The hand targets are local to the actor root. Hand index 0 is negative local X. Call `attach` after posing. The other actors are `atlasCast.F` and `atlasCast.B`. The pose controls `open`, `shock`, `sad` and `walk` use values from 0 to 1. Turn, tilt, lean and nod use radians. The walking phase counts steps. For a quick turnaround call `portrait(seconds, yawRadians, mode)` with mode 0, 1, 2 or 3 for key, listen, run or stand.

## Quality gates

- Deterministic frames: same frame index, same image. No wall-clock animation.
- Check opening, prop handoff, door state and final image on every render;
  re-check the two adjacent cuts after each repair.
- Hand continuity: handle hand vs prop hand must match the shot list.
- Character check against assets/Kit.png: Kit dots/bolt/hoodie, Mina
  cap/pompom/raincoat, Basile curls/glasses/varsity, first and last frame.
- Three motion layers per shot (acting, camera, environment) or the shot fails.
