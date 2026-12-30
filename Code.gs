const SHEET_NAME = 'Responses';
function doGet(e){
  const p=e.parameter||{}, cb=p.callback||'';
  let result={ok:false,message:'Aksi tidak dikenal'};
  try{
    if(p.action==='dashboard'){if(p.pin!==getPin_())throw new Error('PIN guru salah');result={ok:true,records:getRecords_()};}
    else if(p.action==='grade'){if(p.pin!==getPin_())throw new Error('PIN guru salah');grade_(p);result={ok:true};}
  }catch(err){result={ok:false,message:err.message};}
  const body=JSON.stringify(result);
  if(cb && /^[a-zA-Z_$][\w$]*$/.test(cb))return ContentService.createTextOutput(cb+'('+body+')').setMimeType(ContentService.MimeType.JAVASCRIPT);
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e){
  try{
    const raw=e.parameter.payload;if(!raw)throw new Error('Payload kosong');
    const p=JSON.parse(raw);if(p.action!=='submit')throw new Error('Aksi tidak valid');
    const sh=getSheet_();const id=Utilities.getUuid();
    sh.appendRow([id,new Date(),p.student.name,p.student.nis,p.student.kelas,Number(p.mcScore||0),JSON.stringify(p.answers||{}),JSON.stringify(p.essays||[]),'','', '']);
    return ContentService.createTextOutput('OK');
  }catch(err){return ContentService.createTextOutput('ERROR: '+err.message);}
}
function setupProject(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();let sh=ss.getSheetByName(SHEET_NAME);if(!sh)sh=ss.insertSheet(SHEET_NAME);
  if(sh.getLastRow()===0)sh.appendRow(['ID','Waktu kirim','Nama','NIS','Kelas','Nilai PG (0-50)','Jawaban PG','Jawaban esai','Nilai esai (JSON)','Catatan guru','Nilai akhir']);
  sh.setFrozenRows(1);sh.getRange(1,1,1,11).setFontWeight('bold').setBackground('#dceaff');
  const props=PropertiesService.getScriptProperties();if(!props.getProperty('ADMIN_PIN'))props.setProperty('ADMIN_PIN','GANTI_PIN_GURU');
  return 'Setup selesai';
}
function setTeacherPin(){PropertiesService.getScriptProperties().setProperty('ADMIN_PIN','GANTI_DENGAN_PIN_RAHASIA');}
function getPin_(){return PropertiesService.getScriptProperties().getProperty('ADMIN_PIN')||'GANTI_PIN_GURU';}
function getSheet_(){const sh=SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);if(!sh)throw new Error('Jalankan setupProject terlebih dahulu');return sh;}
function getRecords_(){const sh=getSheet_(),v=sh.getDataRange().getValues();return v.slice(1).filter(r=>r[0]).map(r=>({id:String(r[0]),name:String(r[2]),nis:String(r[3]),kelas:String(r[4]),mcScore:Number(r[5]||0),essays:JSON.parse(r[7]||'[]'),essayScores:r[8]?JSON.parse(r[8]):null,teacherNote:String(r[9]||'')}));}
function grade_(p){const sh=getSheet_(),v=sh.getDataRange().getValues(),i=v.findIndex((r,n)=>n>0&&String(r[0])===String(p.id));if(i<1)throw new Error('Peserta tidak ditemukan');const scores=JSON.parse(p.scores);if(!Array.isArray(scores)||scores.length!==5||scores.some(x=>!Number.isInteger(x)||x<0||x>10))throw new Error('Nilai esai tidak valid');const essayTotal=scores.reduce((a,b)=>a+b,0),mc=Number(v[i][5]||0),finalScore=mc+essayTotal;sh.getRange(i+1,9).setValue(JSON.stringify(scores));sh.getRange(i+1,10).setValue(p.note||'');sh.getRange(i+1,11).setValue(finalScore);}
