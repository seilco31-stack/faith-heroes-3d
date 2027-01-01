# ext.py 이름… : dl/real/<이름>.glb 를 불러 제자리 자세로 굳히고 줄여서 dl/real/<이름>.npz (위치·UV·면)과 그림을 뽑는다
import bpy,bmesh,sys,numpy as np,os
R='/root/g3d/dl/real/'; N={'sheep':6000,'goat':6000,'camel':12000,'donkey16':11000,'horse4':12000,'horse1':30000,'cow4':12000,'hen5':8000,'dove3':5000,'raven3':6000,'snake8':7000,'deer13':10000,'whale1':6000,'wolf1':12000,'fox1':10000}
for k in sys.argv[1:]:
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=R+k+'.glb')
    for o in bpy.data.objects:
        if o.type=='ARMATURE' and k!='wolf1': o.data.pose_position='REST'
        if o.type=='ARMATURE' and k=='wolf1':
            a=[x for x in bpy.data.actions if 'IDLE' in x.name][0]; o.animation_data_create(); o.animation_data.action=a
            try: o.animation_data.action_slot=a.slots[0]
            except Exception as e: print(e)
            [setattr(t,'mute',True) for t in o.animation_data.nla_tracks]; bpy.context.scene.frame_set(1)
    bpy.context.view_layer.update(); V=[];U=[];F=[];M=[];G=[];vo=0;names=[]; dg=bpy.context.evaluated_depsgraph_get(); ob=[o for o in bpy.data.objects if o.type=='MESH' and len(o.data.polygons)>1 and not o.name.startswith('Icosphere')]
    if k=='donkey16':
        for o in ob: o.select_set(True)
        bpy.context.view_layer.objects.active=ob[0]; bpy.ops.object.join(); ob=[ob[0]]; bm=bmesh.new(); bm.from_mesh(ob[0].data); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=2e-4); bm.to_mesh(ob[0].data); bm.free(); dg=bpy.context.evaluated_depsgraph_get()
    tot=sum(len(o.data.polygons) for o in ob)
    for oi,o in enumerate(ob):
        me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); me.transform(o.matrix_world); t=bpy.data.objects.new('t',me); bpy.context.scene.collection.objects.link(t)
        bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6); bm.to_mesh(me); bm.free()
        if tot>N[k]:
            bpy.context.view_layer.objects.active=t; m=t.modifiers.new('d','DECIMATE'); m.ratio=N[k]/tot; bpy.context.view_layer.update(); me=bpy.data.meshes.new_from_object(t.evaluated_get(bpy.context.evaluated_depsgraph_get()))
        bm=bmesh.new(); bm.from_mesh(me); bmesh.ops.triangulate(bm,faces=bm.faces); bm.to_mesh(me); bm.free()
        uv=me.uv_layers.active; d={}
        mats=[x.name if x else '' for x in o.data.materials]
        co=np.array([v.co[:] for v in me.vertices]); nr=[l.normal[:] for l in me.corner_normals] if False else None
        for p in me.polygons:
            f=[]
            for li in p.loop_indices:
                vi=me.loops[li].vertex_index; u=tuple(round(q,5) for q in uv.data[li].uv) if uv else (0,0); key=(vi,u)
                if key not in d: d[key]=vo; vo+=1; V.append(co[vi]); U.append(u); G.append(vi+oi*10**7)
                f.append(d[key])
            F.append(f); M.append(oi)
        names.append((o.name,mats))
    V=np.array(V); V=np.stack([V[:,0],V[:,2],-V[:,1]],1); print(k,len(V),len(F),names,V.min(0).round(2),V.max(0).round(2))
    np.savez(R+k+'.npz',v=V,u=np.array(U),f=np.array(F),m=np.array(M),g=np.array(G))
    for i,im in enumerate(bpy.data.images):
        if im.size[0]: im.filepath_raw=f'{R}{k}_{i}.png'; im.file_format='PNG'; im.save(); print('   ',i,im.name,im.size[:])
