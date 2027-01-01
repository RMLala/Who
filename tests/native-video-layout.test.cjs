const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'www/index.html'),'utf8');
const native=fs.readFileSync(path.join(root,'android/app/src/main/java/com/worshipflow/app/NativeAudioPlugin.java'),'utf8');

test('Android video surface does not dim, steal focus, or block the lyrics behind it',()=>{
  assert.match(native,/params\.gravity\s*=\s*Gravity\.TOP\s*\|\s*Gravity\.CENTER_HORIZONTAL/);
  assert.match(native,/params\.dimAmount\s*=\s*0f/);
  assert.match(native,/FLAG_NOT_TOUCH_MODAL/);
  assert.match(native,/FLAG_NOT_FOCUSABLE/);
  assert.match(native,/public void updateVideoBounds\(PluginCall call\)/);
  assert.match(native,/videoDialog\.setCancelable\(false\)/);
});

test('video playback keeps the lyric list, header Sync button, and compact marker toolbar in the stage',()=>{
  assert.match(html,/class="native-video-placeholder"/);
  assert.match(html,/id="syb"/);
  assert.match(html,/NativeAudioAPI\.updateVideoBounds/);
  assert.match(html,/class="ly \$\{g\.sync&&g\.sync\.length\?'sy':''\}"/);
  assert.match(html,/id="sbar" class="sbar"/);
  assert.match(html,/#stage\.syn \.sc\{padding-bottom:calc\(124px \+ env\(safe-area-inset-bottom\)\)\}/);
});

test('native marker reads the current VideoView timestamp before saving',()=>{
  assert.match(native,/public void getVideoState\(PluginCall call\)/);
  assert.match(html,/await NativeAudioAPI\.getVideoState\(\)/);
});

test('Android video plugin guards prepared state and immersive activity null-safety',()=>{
  assert.match(native,/private boolean videoPrepared = false;/);
  assert.match(native,/videoDialog\.requestWindowFeature\(Window\.FEATURE_NO_TITLE\)/);
  assert.match(native,/if \(videoView == null \|\| !videoPrepared\)/);
  assert.match(native,/Activity activity = getActivity\(\);\s*if \(activity == null\)/);
});

test('timed resources track native video playback and stop revokes blob URLs',()=>{
  assert.match(html,/nativeTrack\|\|nativeVideoTrack\|\|\$\('#au'\)/);
  assert.match(html,/function stop\(\)\{[\s\S]*URL\.revokeObjectURL\(url\)/);
});
