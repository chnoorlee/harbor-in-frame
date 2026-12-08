# Character asset sources and delivery

These are original project-authored models. No Messenger, Chaoshan, stock-avatar, paid, or downloaded character assets are included.

## Runtime asset path

`planet-characters.js` exports `makePainterlyCast()` from `painterly-cast.js`. The game imports and constructs the actual weighted geometry from `painterly-character-assets.js`; it does not load a placeholder, a renamed old model, or an empty GLB loader.

The editable source contains seven authored proportion profiles, a curved face surface, UV-equipped garment cross sections, hair surfaces and continuous arm/trouser geometry. Every actor has an `ActorRoot` role (the returned `root`), separate `VisualRoot`, 19 independent bones, normalized skin weights, and independently mutable clothing materials. Geometry is cached within a cast factory. The body, arms, sleeves and trousers are real `THREE.SkinnedMesh` instances. Head, cap, shoes and grasping palm/finger/thumb components follow the same bone hierarchy. No static outline shell is applied to skinned geometry.

The dressed postie silhouette is about 5.5 heads tall. Zhou is slightly shorter and has a wider lower face, fuller waist, broader neck/shoulder proportions, larger ears, pale hair, eyelid folds and a small moustache. Other neighbours and pedestrian variants select different face/body profiles. Expressions include blink lids, eye direction, a smile morph, listening head motion and reading posture. There is no speech lip sync.

UVs and authored local brush coordinates remain tied to the model. The live painterly shader is in `toon-style.js`; there are no external raster texture dependencies. Skin/cloth/hair have explicit surface tags. All generated assets share the project's existing code/asset terms; the repository currently has no standalone license grant, so this document does not invent an MIT license.

## Exported GLB files

Run `node scripts/export-painterly-characters.mjs` to rebuild:

- `public/models/postie-painterly.glb`
- `public/models/zhou-painterly.glb`
- `public/models/painterly-manifest.json`

Each GLB contains the real 19-bone rig, eight weighted mesh components in the default visible outfit, UVs, skin weights, the smile morph and ten baked clips: `idle`, `start`, `walk`, `run`, `stop`, `turn`, `offer`, `receive`, `read`, `operate`. The postie exports rolled sleeves and Zhou exports long sleeves. Hidden alternate clothing is excluded because glTF does not preserve Three.js visibility flags; all wardrobe variants remain in the editable source and runtime. Clips are generated from the same procedural pose functions at 24 samples per second. The actor's world position has no animation track; controller displacement is authoritative. `turn` is the attention/upper-body turn component; heading and foot unlocking remain controlled by the runtime.

The GLBs are editable interchange deliveries, not the runtime loading path. The runtime retains procedural control so wardrobe changes, spherical foot targets and reachable hand targets can be applied to one live rig without repeatedly creating animation actions. Exported standard PBR materials preserve the base palette and matte response; they do not contain the application's custom painterly shader. The exports can be opened with a glTF editor, and tests parse them with the project-locked `GLTFLoader`.

## Coordinates and evaluation order

- Right-handed, local `+Y` radial up, local `+Z` forward; authored dressed height approximately 1.88–1.92 units before the small sole-contact correction.
- The game controls `root.position`, `root.quaternion`, and uniform `root.scale`. `dimensions` exposes `authored`, `world`, `scale`, and `gait` values.
- Set `setExpression()` / `setPerformance()`; call `pose()` for the base procedural motion; update world matrices; obtain world sole centres with `getFootContacts()`; update the independent foot-support solver; call `applyFootSupport()`; then render.
- Hand targets passed to `setPerformance({handTargets:{left,right}})` are world points. Two-bone arm solving includes the rotated wrist-to-grip lever, clamps reach and bends toward a stable elbow direction. Reachable targets are solved at the actual palm grip, not an approximate wrist offset. `handAnchors.left/right/bag` are the actual object attachment anchors used by the story runtime.
- `applyFootSupport()` receives world sole targets, normals, weights and a world-unit pelvis offset. It preserves the base heel/toe pitch while aligning feet to each contact surface. Actual residual drift must be measured after this call; a unit test alone does not prove visual naturalness.

## Verification and limits

The character checks inspect normalized weights, independent skeleton/material state, visibly deforming arm vertices, spherical root transforms applied exactly once, curved facial normals, expressions, camera framing of deformed geometry, and real GLB skins/clips. Existing stance, wardrobe and spherical shoe-contact regressions remain in place.

The source-driven animations are authored approximations, not motion capture. Hands have a palm, grouped fingers and an opposable thumb, not five independently articulated fingers. Visual acceptance, foot-contact recordings and performance conditions belong to the corresponding review evidence. No claim of 100% Messenger reproduction or measured zero sliding is made by this asset manifest.
