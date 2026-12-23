# 동물 모델(Quaternius CC0)을 한 번 더 둥글게 나누고 필요한 동작만 남긴다: python3 mkanim.py in out clip,clip
import bpy,sys
src,out,keep=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=src)
print([a.name for a in bpy.data.actions])
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
for t in list(arm.animation_data.nla_tracks) if arm.animation_data else []:
    n=t.strips[0].action.name if t.strips and t.strips[0].action else t.name
    if not any(n==k or n.startswith(k+'_Animal') or n.split('|')[-1]==k or t.name==k for k in keep): arm.animation_data.nla_tracks.remove(t)
for o in [o for o in bpy.data.objects if o.type=='MESH' and not any(m.type=='ARMATURE' for m in o.modifiers)]: bpy.data.objects.remove(o)
n=0
for o in [o for o in bpy.data.objects if o.type=='MESH']:
    bpy.context.view_layer.objects.active=o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.remove_doubles(threshold=1e-4); bpy.ops.mesh.tris_convert_to_quads(); bpy.ops.mesh.customdata_custom_splitnormals_clear(); bpy.ops.object.mode_set(mode='OBJECT')
    m=o.modifiers.new('s','SUBSURF'); m.levels=1; bpy.ops.object.modifier_move_to_index(modifier='s',index=0); bpy.ops.object.modifier_apply(modifier='s'); bpy.ops.object.shade_smooth(); n+=len(o.data.polygons)*2
print('tris',n)
bpy.ops.export_scene.gltf(filepath=out,export_format='GLB',export_animation_mode='NLA_TRACKS',export_yup=True,export_force_sampling=False,export_optimize_animation_size=True)
