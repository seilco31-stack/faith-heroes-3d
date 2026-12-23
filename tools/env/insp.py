import bpy,sys,glob
for d in sys.argv[1:]:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=glob.glob(d+'/1k/*.gltf')[0])
    for o in bpy.data.objects:
        if o.type=='MESH': print('@@',d.split('/')[-1],o.name,len(o.data.polygons),[round(v,2) for v in o.dimensions],[(m.name,m.blend_method,m.alpha_threshold) for m in o.data.materials],[round(v,1) for v in o.location])
