import { constants, copyFileSync, mkdirSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = fileURLToPath(new URL("../public/audio-v2/", import.meta.url));
const packs = readdirSync(new URL("../audio-packs/", import.meta.url))
  .filter((name) => /^voices-\d+\.tar\.gz$/.test(name))
  .sort();

const updates = readdirSync(new URL("../audio-packs/", import.meta.url))
  .filter((name) => /^math-\d+\.tar\.gz$/.test(name)).sort();
if (updates.length !== 28) throw new Error("Thiếu gói phát âm DANG360 Math.");

if (!packs.length) throw new Error("Không tìm thấy gói âm thanh MathLex.");

mkdirSync(output, { recursive: true });
const staged = mkdtempSync(join(tmpdir(), "mathlex-audio-"));
try {
  for (const pack of packs) {
    const result = spawnSync("tar", ["-xzf", `audio-packs/${pack}`, "-C", staged], { cwd: root, encoding: "utf8" });
    if (result.error || result.status !== 0) {
      throw new Error(`Không thể giải nén ${pack}: ${result.error?.message ?? result.stderr}`);
    }
  }
  // Versioned updates override legacy files, including tracks already in public.
  for (const pack of updates) {
    const result = spawnSync("tar", ["-xzf", `audio-packs/${pack}`, "-C", output], { cwd: root, encoding: "utf8" });
    if (result.error || result.status !== 0) throw new Error(`Không thể giải nén ${pack}`);
  }
  for (const region of ["us", "uk"]) {
    const source = join(staged, region);
    const destination = join(output, region);
    mkdirSync(destination, { recursive: true });
    for (const name of readdirSync(source)) {
      try {
        copyFileSync(join(source, name), join(destination, name), constants.COPYFILE_EXCL);
      } catch (error) {
        if (error.code !== "EEXIST") throw error;
      }
    }
  }
} finally {
  rmSync(staged, { recursive: true, force: true });
}

for (const region of ["us", "uk"]) {
  const tracks = readdirSync(join(output, region)).filter((name) => name.endsWith(".mp3"));
  console.log(`MathLex đã chuẩn bị ${tracks.length} tệp MP3 cho giọng ${region.toUpperCase()}.`);
}

const readings = readdirSync(join(root,"audio-packs")).filter(name=>/^read-\d+\.tar\.gz$/.test(name));
if (readings.length !== 20) throw new Error("Thiếu gói đọc công thức");
for (const name of readings) {
  const unpack = spawnSync("tar", ["-xzf",join(root,"audio-packs",name),"-C",join(root,"public")],{encoding:"utf8"});
  if (unpack.status !== 0) throw new Error(name+": "+unpack.stderr);
}
for (const voice of ["us","uk"]) {
  const names = new Set(readdirSync(join(root,"public","formula-audio",voice)));
  for (let id=1;id<=200;id++) if(!names.has(id+".mp3")) throw new Error("Missing "+voice+" "+id);
}

const dialoguePacks = [
 ...Array.from({length:4},(_,i)=>'talk'+i),
 ...Array.from({length:5},(_,i)=>'dlg'+i),
 ...Array.from({length:26},(_,i)=>'part'+(i+10)),
 ...Array.from({length:15},(_,i)=>'stress'+i)
];
for(const pack of dialoguePacks){
 const run=spawnSync("tar",["-xzf",join(root,"audio-packs",pack+".tar.gz"),"-C",join(root,"public")],{encoding:"utf8"});
 if(run.status!==0)throw new Error(run.stderr);
}
for(const v of ["us","uk"]){
 const clips=new Set(readdirSync(join(root,"public","talk-audio",v)));
 for(let i=0;i<400;i++)if(!clips.has(i+".mp3"))throw new Error("Missing dialogue "+v+" "+i);
}

for(let i=0;i<30;i++){
 const run=spawnSync("tar",["-xzf",join(root,"audio-packs","lessonen"+i+".tar.gz"),"-C",join(root,"public")],{encoding:"utf8"});
 if(run.status!==0)throw new Error(run.stderr);
}
for(const v of ["us","uk"]){
 const clips=new Set(readdirSync(join(root,"public","teach-audio",v)));
 for(let i=0;i<300;i++)if(!clips.has(i+".mp3"))throw new Error("Missing teacher clip "+v+" "+i);
}

for(let i=0;i<16;i++){
 const run=spawnSync('tar',['-xzf',join(root,'audio-packs','lecture'+i+'.tar.gz'),'-C',join(root,'public')],{encoding:'utf8'});
 if(run.status!==0)throw new Error(run.stderr);
}
for(const voice of ['us','uk']){
 const clips=new Set(readdirSync(join(root,'public','lesson-audio',voice)));
 for(let i=0;i<120;i++)if(!clips.has(i+'.mp3'))throw new Error('Missing rehearsal '+voice+' '+i);
}
