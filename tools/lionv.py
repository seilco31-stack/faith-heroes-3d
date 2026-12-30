# 가볍게 만든 사자를 블렌더로 한 장 찍어 본다: python3 mk/lionv.py 동작 프레임 출력
import bpy,sys,math
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath='/root/g3d/dl/lion/lion_s.glb')
