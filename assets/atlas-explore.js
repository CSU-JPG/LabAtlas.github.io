const atlasExplore = (() => {
"use strict";
// Paper experiment atlas, keyed by the stable catalog ID.
const experiments = {
  "barton_pendulum": {"platform": "Marvin Pro", "modality": "Physical apparatus experiments", "objective": "Controlled comparison"},
  "hookes_law": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Law verification"},
  "lever_balance": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Law verification"},
  "maxwell_wheel": {"platform": "UR5e", "modality": "Physical apparatus experiments", "objective": "Phenomenon observation"},
  "pendulum_length_period": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Controlled comparison"},
  "ramp_car_distance": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Controlled comparison"},
  "standing_waves_string": {"platform": "AgileX PiPER", "modality": "Physical apparatus experiments", "objective": "Controlled comparison"},
  "communicating_vessels": {"platform": "Marvin Pro", "modality": "Physical apparatus experiments", "objective": "Law verification"},
  "floating_body_stability": {"platform": "AgileX PiPER", "modality": "Physical apparatus experiments", "objective": "Controlled comparison"},
  "peristaltic_pump": {"platform": "Tianji M6", "modality": "Physical apparatus experiments", "objective": "Controlled comparison"},
  "solid_density": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Quantitative measurement"},
  "hydraulic_piston_displacement": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Law verification"},
  "rotational_viscometer_glycerol": {"platform": "UR5e", "modality": "Instrumental analysis", "objective": "Controlled comparison"},
  "illuminance_distance": {"platform": "Galaxea R1", "modality": "Instrumental analysis", "objective": "Law verification"},
  "long_optical_bench": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Controlled comparison"},
  "polarimeter_water_sucrose": {"platform": "Franka Panda", "modality": "Instrumental analysis", "objective": "Quantitative measurement"},
  "projection_spectroscope_filter_transmission": {"platform": "ARX X5", "modality": "Instrumental analysis", "objective": "Controlled comparison"},
  "helmholtz_compass": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Controlled comparison"},
  "p115_zinc_copper_cell": {"platform": "AgileX PiPER", "modality": "Wet-laboratory experiments", "objective": "Controlled comparison"},
  "solar_incidence": {"platform": "UR5e", "modality": "Physical apparatus experiments", "objective": "Controlled comparison"},
  "wheatstone_bridge_unknown_resistance": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Quantitative measurement"},
  "salt_dissolution": {"platform": "Franka Panda", "modality": "Wet-laboratory experiments", "objective": "Controlled comparison"},
  "sugar_water_bath": {"platform": "UR5e", "modality": "Wet-laboratory experiments", "objective": "Controlled comparison"},
  "gas_syringe_volume": {"platform": "Franka Panda", "modality": "Wet-laboratory experiments", "objective": "Quantitative measurement"},
  "boyle_isothermal": {"platform": "ARX X5", "modality": "Physical apparatus experiments", "objective": "Law verification"},
  "ammonia_fountain": {"platform": "Franka Panda", "modality": "Wet-laboratory experiments", "objective": "Phenomenon observation"},
  "acid_base_titration": {"platform": "Franka Panda", "modality": "Wet-laboratory experiments", "objective": "Quantitative measurement"},
  "centrifugal_separation": {"platform": "Franka Panda", "modality": "Wet-laboratory experiments", "objective": "Sample preparation"},
  "p105_flame_test": {"platform": "KUKA iiwa14", "modality": "Wet-laboratory experiments", "objective": "Phenomenon observation"},
  "p107_iron_ion_test": {"platform": "Kinova Gen3", "modality": "Wet-laboratory experiments", "objective": "Controlled comparison"},
  "jar_test_floc_settling": {"platform": "Tianji M6", "modality": "Wet-laboratory experiments", "objective": "Controlled comparison"},
  "uvvis_standard_curve": {"platform": "Franka Panda", "modality": "Instrumental analysis", "objective": "Quantitative measurement"},
  "buffer_ph_adjustment": {"platform": "Franka Panda", "modality": "Wet-laboratory experiments", "objective": "Sample preparation"},
  "p098_copper_aqua_complex": {"platform": "SO-101", "modality": "Wet-laboratory experiments", "objective": "Controlled comparison"},
  "volumetric_saline_100ml": {"platform": "Tianji M6", "modality": "Wet-laboratory experiments", "objective": "Sample preparation"},
  "p036_silicic_acid_metered": {"platform": "ARX X5", "modality": "Wet-laboratory experiments", "objective": "Sample preparation"},
  "sodium_chloride_solution": {"platform": "KUKA iiwa14", "modality": "Wet-laboratory experiments", "objective": "Sample preparation"},
  "molybdenum_blue_mo154": {"platform": "Franka Panda", "modality": "Wet-laboratory experiments", "objective": "Phenomenon observation"},
  "luminol_two_color_chemiluminescence": {"platform": "Tianji M6", "modality": "Wet-laboratory experiments", "objective": "Phenomenon observation"},
  "bell_jar_lung_ventilation": {"platform": "Franka Panda", "modality": "Physical apparatus experiments", "objective": "Phenomenon observation"},
  "culture_plate_incubation_retrieval": {"platform": "Galaxea R1", "modality": "Wet-laboratory experiments", "objective": "Sample preparation"},
  "pcr_thermal_cycle": {"platform": "Franka Panda", "modality": "Wet-laboratory experiments", "objective": "Sample preparation"},
  "starch_iodine": {"platform": "Franka Panda", "modality": "Wet-laboratory experiments", "objective": "Controlled comparison"},
  "bubble_potometer_wind": {"platform": "UR5e", "modality": "Wet-laboratory experiments", "objective": "Controlled comparison"},
  "stereo_microscope_anther_stigma": {"platform": "Franka Panda", "modality": "Instrumental analysis", "objective": "Controlled comparison"},
};

// From paper/scripts/experiment_criterion_roles.json, protocols[task][criterion][1].
// A task belongs to each operation represented in its criteria, once per group.
const operationTasks = {
  "Pick and place": ["barton_pendulum","buffer_ph_adjustment","centrifugal_separation","culture_plate_incubation_retrieval","p105_flame_test","floating_body_stability","illuminance_distance","lever_balance","polarimeter_water_sucrose","sodium_chloride_solution","stereo_microscope_anther_stigma"],
  "Align and connect": ["acid_base_titration","barton_pendulum","bell_jar_lung_ventilation","buffer_ph_adjustment","centrifugal_separation","communicating_vessels","culture_plate_incubation_retrieval","floating_body_stability","illuminance_distance","jar_test_floc_settling","lever_balance","maxwell_wheel","pcr_thermal_cycle","peristaltic_pump","polarimeter_water_sucrose","ramp_car_distance","salt_dissolution","volumetric_saline_100ml","solid_density","sugar_water_bath","uvvis_standard_curve","p115_zinc_copper_cell","gas_syringe_volume","hydraulic_piston_displacement","projection_spectroscope_filter_transmission","rotational_viscometer_glycerol","stereo_microscope_anther_stigma","wheatstone_bridge_unknown_resistance","ammonia_fountain"],
  "Dose and transfer": ["acid_base_titration","buffer_ph_adjustment","centrifugal_separation","communicating_vessels","p098_copper_aqua_complex","p107_iron_ion_test","jar_test_floc_settling","salt_dissolution","volumetric_saline_100ml","p036_silicic_acid_metered","solid_density","starch_iodine","sugar_water_bath","gas_syringe_volume","sodium_chloride_solution","molybdenum_blue_mo154","ammonia_fountain","luminol_two_color_chemiluminescence"],
  "Mix and stir": ["buffer_ph_adjustment","centrifugal_separation","jar_test_floc_settling","salt_dissolution","volumetric_saline_100ml","p036_silicic_acid_metered","starch_iodine","sodium_chloride_solution","molybdenum_blue_mo154","ammonia_fountain","luminol_two_color_chemiluminescence"],
  "Operate controls": ["buffer_ph_adjustment","centrifugal_separation","communicating_vessels","culture_plate_incubation_retrieval","helmholtz_compass","jar_test_floc_settling","long_optical_bench","pcr_thermal_cycle","peristaltic_pump","polarimeter_water_sucrose","standing_waves_string","sugar_water_bath","uvvis_standard_curve","gas_syringe_volume","solar_incidence","sodium_chloride_solution","bubble_potometer_wind","rotational_viscometer_glycerol","wheatstone_bridge_unknown_resistance","ammonia_fountain"],
  "Adjust and calibrate": ["buffer_ph_adjustment","centrifugal_separation","lever_balance","long_optical_bench","pendulum_length_period","peristaltic_pump","polarimeter_water_sucrose","ramp_car_distance","solid_density","standing_waves_string","sugar_water_bath","solar_incidence","bubble_potometer_wind","projection_spectroscope_filter_transmission","stereo_microscope_anther_stigma","wheatstone_bridge_unknown_resistance"],
  "Control motion": ["barton_pendulum","bell_jar_lung_ventilation","maxwell_wheel","pendulum_length_period","hydraulic_piston_displacement","boyle_isothermal"],
  "Take readings": ["centrifugal_separation","communicating_vessels","floating_body_stability","hookes_law","illuminance_distance","pendulum_length_period","peristaltic_pump","polarimeter_water_sucrose","ramp_car_distance","volumetric_saline_100ml","p036_silicic_acid_metered","solid_density","uvvis_standard_curve","p115_zinc_copper_cell","gas_syringe_volume","solar_incidence","sodium_chloride_solution","boyle_isothermal","bubble_potometer_wind","rotational_viscometer_glycerol","wheatstone_bridge_unknown_resistance"],
  "Observe and verify": ["acid_base_titration","barton_pendulum","bell_jar_lung_ventilation","centrifugal_separation","p098_copper_aqua_complex","culture_plate_incubation_retrieval","p105_flame_test","floating_body_stability","helmholtz_compass","p107_iron_ion_test","jar_test_floc_settling","lever_balance","long_optical_bench","maxwell_wheel","p036_silicic_acid_metered","standing_waves_string","starch_iodine","sugar_water_bath","gas_syringe_volume","hydraulic_piston_displacement","projection_spectroscope_filter_transmission","stereo_microscope_anther_stigma","molybdenum_blue_mo154","ammonia_fountain","luminol_two_color_chemiluminescence"],
  "Clean up and reset": ["bell_jar_lung_ventilation","buffer_ph_adjustment","centrifugal_separation","communicating_vessels","p105_flame_test","hookes_law","jar_test_floc_settling","maxwell_wheel","pcr_thermal_cycle","peristaltic_pump","polarimeter_water_sucrose","salt_dissolution","volumetric_saline_100ml","solid_density","starch_iodine","sugar_water_bath","uvvis_standard_curve","projection_spectroscope_filter_transmission","rotational_viscometer_glycerol","wheatstone_bridge_unknown_resistance"]
};

let groupCache;
function rankingGroups(){
  if(groupCache)return groupCache;
  const group=(type,key,label,ids)=>({type,key,label,ids:new Set(ids)});
  const taskIds=predicate=>tasks.filter(predicate).map(t=>t.id);
  const platforms=[...new Set(tasks.map(t=>experiments[t.id]?.platform).filter(Boolean))].sort();
  // The paper counts both mobile bimanual tasks in the dual-gripper group.
  const setup=t=>t.robot==='mobile'?'dual-gripper':t.robot;
  groupCache={
    discipline:disciplines.map(d=>group('discipline',d,fullDiscipline(d).replace(' & ',' and '),taskIds(t=>t.discipline===d))),
    // Appendix: protocol length counts scored steps, one criterion per step.
    length:[
      group('length','short','Short (4–6 steps)',taskIds(t=>t.testPointCount>=4 && t.testPointCount<=6)),
      group('length','intermediate','Intermediate (7–9 steps)',taskIds(t=>t.testPointCount>=7 && t.testPointCount<=9)),
      group('length','long','Long (≥10 steps)',taskIds(t=>t.testPointCount>=10))
    ],
    operation:Object.entries(operationTasks).map(([name,ids])=>group('operation',name,name,ids)),
    robot:['single-dexterous','dual-dexterous','single-gripper','dual-gripper'].map(key=>group('robot',key,tlabel(ROBOT_TYPES[key]),taskIds(t=>setup(t)===key))),
    platform:platforms.map(name=>group('platform',name,name,taskIds(t=>experiments[t.id]?.platform===name)))
  };
  return groupCache;
}

const tasks = window.LAB_TASKS, assets = window.LAB_ASSET_CATALOG;
const runs = new Map(tasks.map(t=>[t.id, taskRuns(t).filter(r=>r.verified && r.status!=='pending')]));
const links = new Map(assets.map(a=>[a.id,tasks.filter(t=>t.assetIds.includes(a.id))]));
const usage = a => links.get(a.id).length;
const cohort = a => usage(a)===0?'none':usage(a)===1?'single':'shared';
const tr = (en,zh) => (en);
const value = id => $(id).value;
const fits = (id,key) => value(id)==='all'||value(id)===key;
const optionPairs = (values,label=x=>x) => [...new Set(values)].map(x=>[x,label(x)]);
const usageOptions = () => [['shared',('Multiple tasks')],['single',('One task')],['none',('Unlinked')]];
const disciplinesList = () => optionPairs(disciplines, dlabel);
// A lab's primary use is independent of the tasks that happen to be recorded in it.
const sceneSubjects = {
  Chemistry:"Chemistry", Biology:"Biology", Engineering:"Engineering", 'Materials science':"Materials science",
  Physics:"Physics", 'Environmental science':"Environmental science", General:"General"
};
const sceneKey = a => Object.hasOwn(sceneSubjects,a.discipline) ? a.discipline : 'General';
const sceneLabel = a => (sceneKey(a));
const sceneOptions = () => optionPairs(Object.keys(sceneSubjects), d=>(d));
function updateAssetFacets(){
  const scenes=assetType==='Lab Scene', host=$('assetFacets');
  if(host.dataset.scenes===String(scenes))return;
  const select=$('assetDiscipline');
  host.dataset.scenes=String(scenes);
  select.replaceChildren(new Option(dict().all,'all'));
  for(const [key,label] of scenes?sceneOptions():disciplinesList()){
    const option=new Option(label,key);
    option.title=scenes?label:fullDiscipline(key);
    select.append(option);
  }
  $('assetUsage').parentElement.hidden=scenes;
  if(scenes)$('assetUsage').value='all';
}
const sortLabel = () => ('Sort by');
function field(host,id,title,options,first=dict().all){
  const label = host.tagName==='LABEL'?host:document.createElement('label');
  const caption=document.createElement('span'),select=document.createElement('select');
  caption.textContent=title;
  select.id=id;
  select.append(new Option(first,'all'),...options.map(([k,v])=>new Option(v,k)));
  label.append(caption,select);
  if(label!==host)host.append(label);
}
const routes = {
  tasks:{robot:'robotFilter',discipline:'disciplineFilter',duration:'durationFilter',steps:'stepsFilter',platform:'platformFilter',modality:'modalityFilter',objective:'goalFilter',agent:'agentFilter',outcome:'outcomeFilter',sort:'taskSort'},
  assets:{discipline:'assetDiscipline',experiment:'assetTask',platform:'assetPlatform',usage:'assetUsage',sort:'assetSort'}
};
const search = route => $(route==='tasks'?'taskSearch':'assetSearch');
const advanced = ['platformFilter','modalityFilter','goalFilter','agentFilter','outcomeFilter'];
function init(){
  const small=matchMedia('(max-width:560px)');
  function hints(){
    $('taskSearch').placeholder=small.matches?('Search tasks…'):dict().placeholderSearch;
    $('assetSearch').placeholder=small.matches?('Search assets…'):('Search equipment, scenes or tasks…');
  }
  hints();small.addEventListener('change',hints);
  const panel=$('advancedPanel'), lib=$('assetFacets');
  const types=[['Physical apparatus experiments',('Physical apparatus')],['Wet-laboratory experiments',('Wet lab')],['Instrumental analysis',('Instrumental analysis')]];
  const goals=['Controlled comparison','Sample preparation','Law verification','Quantitative measurement','Phenomenon observation'].map(key=>[key,key]);
  const platforms = optionPairs(Object.values(experiments).map(i=>i.platform).sort());
  const agents=summarizeRuns().map(({agent})=>[agent,agentParts(agent).model]);
  field(panel,'platformFilter',('Robot platform'),platforms);
  field(panel,'modalityFilter',('Experiment type'),types);
  field(panel,'goalFilter',('Objective'),goals);
  field(panel,'agentFilter',('Model'),agents,('All models'));
  field(panel,'outcomeFilter',('Outcome'),[['solved',''],['failed','']]);
  field($('sortSlot'),'taskSort',sortLabel(),[
    ['steps',('Most steps')],['duration',('Longest demo')],['points',('Most test points')],
    ['fewest',('Fewest successes')],['most',('Most successes')]
  ],('Task order'));
  field(lib,'assetDiscipline',('Discipline'),[]);
  field(lib,'assetTask',('Used in task'),tasks.map(t=>[t.id,`${taskNumber(t)} · ${taskName(t)}`]));
  field(lib,'assetPlatform',('Robot platform'),platforms);
  field(lib,'assetUsage',('Task coverage'),usageOptions());
  field($('assetSortSlot'),'assetSort',sortLabel(),[['usage',('Most used')],['name',('Name A–Z')]],('Catalog order'));
  const clear=document.createElement('button');
  clear.type='button';clear.className='reset-filters';clear.id='clearAssets';clear.textContent=dict().resetFilters;
  clear.addEventListener('click',()=>{restore('assets',new URLSearchParams());renderAssets();});
  lib.append(clear);
  lib.addEventListener('change',renderAssets);
  $('assetSort').addEventListener('change',renderAssets);
  for(const o of $('disciplineFilter').options)if(o.value!=='all')o.title=fullDiscipline(o.value);
  updateAssetFacets();
  for(const id of ['taskGrid','assetGrid']){
    $(id).addEventListener('load',event=>{
      if(event.target.tagName==='IMG')event.target.parentElement.style.removeProperty('--preview');
    },true);
  }
  initGlobe();
}
function restore(route,params){
  search(route).value=params.get('q')||'';
  if(route==='assets'){
    const type=params.get('type');
    assetType=type==='apparatus'||assets.some(a=>a.type===type)?type:'all';
    updateAssetFacets();
  }
  for(const [key,id] of Object.entries(routes[route])){
    const input=$(id), wanted=params.get(key);
    const hiddenCoverage=id==='assetUsage'&&assetType==='Lab Scene';
    input.value=!hiddenCoverage&&Array.from(input.options).some(o=>o.value===wanted)?wanted:'all';
  }
  if(route==='tasks'){
    const open=advanced.some(id=>value(id)!=='all');
    $('advancedPanel').hidden=!open;
    $('advancedToggle').setAttribute('aria-expanded',String(open));
  }
}
function sync(route){
  if(route==='assets')updateAssetFacets();
  if(route==='tasks'){
    const total=advanced.filter(id=>value(id)!=='all').length;
    $('advancedToggle').lastElementChild.textContent=dict().moreFilters+(total?' ('+total+')':'');
    const all=value('agentFilter')==='all', opts=$('outcomeFilter').options;
    opts[1].text=all?('Any succeeded'):('Succeeded');
    opts[2].text=all?('None succeeded'):('Failed');
  }
  if(activeRoute!==route)return;
  const params=new URLSearchParams();
  if(search(route).value)params.set('q',search(route).value);
  if(route==='assets'&&assetType!=='all')params.set('type',assetType);
  for(const [key,id] of Object.entries(routes[route])){
    const input=$(id);
    input.title=input.selectedOptions[0]?.title||input.selectedOptions[0]?.text||'';
    if(input.value!=='all')params.set(key,input.value);
  }
  const target='#/'+route+(params.size?'?'+params:'');
  if(target!==location.hash&&!routeParams().has('task'))history.replaceState(null,'',target);
}
function outcomes(t){return runs.get(t.id).filter(r=>fits('agentFilter',r.agentName));}
function successes(t){return outcomes(t).filter(r=>r.status==='solved').length;}
function matchTask(t){
  const meta=experiments[t.id]||{};
  if(!fits('platformFilter',meta.platform)||!fits('modalityFilter',meta.modality)||!fits('goalFilter',meta.objective))return false;
  if(value('agentFilter')==='all'&&value('outcomeFilter')==='all')return true;
  return outcomes(t).length>0 && fits('outcomeFilter',successes(t)?'solved':'failed');
}
function matchAsset(a){
  if(assetType==='apparatus'?a.type==='Lab Scene':assetType!=='all'&&assetType!==a.type)return false;
  if(assetType==='Lab Scene'){
    if(!fits('assetDiscipline',sceneKey(a)))return false;
    if(value('assetTask')==='all'&&value('assetPlatform')==='all')return true;
    return links.get(a.id).some(t=>fits('assetTask',t.id)&&fits('assetPlatform',experiments[t.id]?.platform));
  }
  if(!fits('assetUsage',cohort(a)))return false;
  if(['assetDiscipline','assetTask','assetPlatform'].every(id=>value(id)==='all'))return true;
  return links.get(a.id).some(t=>fits('assetDiscipline',t.discipline)&&fits('assetTask',t.id)&&fits('assetPlatform',experiments[t.id]?.platform));
}
function sortTasks(list){
  const key={steps:t=>t.steps.length,duration:t=>t.durationSeconds,points:t=>t.testPointCount,most:successes,fewest:t=>-successes(t)}[value('taskSort')];
  return key?list.sort((a,b)=>key(b)-key(a)):list;
}
function sortAssets(list){
  if(value('assetSort')==='usage')return list.sort((a,b)=>usage(b)-usage(a));
  if(value('assetSort')==='name')return list.sort((a,b)=>contentName(a).localeCompare(contentName(b),lang));
  return list;
}
const taskTerms=t=>[runDiscCode(t.discipline),...Object.values(experiments[t.id]||{})].join(' ');
function assetTerms(a){
  const terms=links.get(a.id).map(t=>[t.title,t.zh,t.discipline,dlabel(t.discipline),taskTerms(t)].join(' '));
  if(a.type==='Lab Scene')terms.push(sceneKey(a),sceneSubjects[sceneKey(a)]);
  return terms.join(' ');
}
function taskSummary(t){
  const chosen=value('agentFilter')!=='all';
  const n=successes(t),count=outcomes(t).length;
  const result=chosen?(n?('Succeeded'):('Failed')):n+'/'+count+(' succeeded');
  const label=value('taskSort')==='points'?t.testPointCount+(' points'):dict().stepOption(t.steps.length);
  const state=n?'is-solved':chosen?'is-failed':'is-zero';
  return '<div class="library-detail"><span>'+clean(label)+'</span><span class="'+state+'">'+clean(result)+'</span></div>';
}
function assetSummary(a){
  if(a.type==='Lab Scene')return '<span class="asset-uses">'+clean(sceneLabel(a))+'</span>';
  const n=usage(a);
  return '<span class="asset-uses">'+(n?(n+(n===1?' task':' tasks')):('Unlinked'))+'</span>';
}

function initGlobe(){
  const root=$('explore'),canvas=$('photoGlobe'),ctx=canvas.getContext('2d');
  const sets=[
    {name:('Tasks'),list:tasks,route:'tasks'},
    {name:('Equipment'),list:assets.filter(a=>a.type!=='Lab Scene'),route:'assets?type=apparatus'},
    {name:('Lab scenes'),list:assets.filter(a=>a.type==='Lab Scene'),route:'assets?type=Lab+Scene'}
  ];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const pi=Math.PI, clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
  let group=0,points=false,tiles=[],front=[],caption=null,yaw=0,pitch=0,drag=null,hover=null;
  let width=0,height=0,frame=0,last=0,visible=false,aim=null;
  const stage=canvas.closest('.orb-stage');
  // Only an explicit pause persists beyond an interaction with the globe.
  let paused=reduced.matches,inside=false,keyboardHold=false;
  const sheet=new Image();sheet.decoding='async';
  const pause=$('orbPause'),label=$('orbItem');
  const icon=path=>'<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" fill="none" aria-hidden="true"><path d="'+path+'"/></svg>';
  const forward=icon('M5 12h14m-6-6 6 6-6 6');
  $('orbHint').textContent=('Drag to rotate · Select a tile to open');
  canvas.setAttribute('aria-label',('Collection globe. Use the arrow keys to browse and Enter to open.'));
  $('collectionTabs').innerHTML=sets.map((s,i)=>'<button type="button" data-collection="'+i+'"><b>'+s.list.length+'</b><span>'+s.name+'</span></button>').join('');
  $('breakdownUnits').innerHTML=[('Tasks'),('Test points')].map((s,i)=>'<button type="button" data-unit="'+i+'">'+s+'</button>').join('');
  function breakdown(){
    const set=sets[group];
    const rows=group===0?disciplines.map(d=>[dlabel(d), disciplineStats.get(d)[points?'points':'tasks'],'tasks?discipline='+encodeURIComponent(d)+(points?'&sort=points':''),d,fullDiscipline(d)]):
      group===1?['Equipment','Accessories','Container'].map(type=>[assetTypeLabel(type),set.list.filter(a=>a.type===type).length,'assets?type='+type,type]):
      sceneOptions().map(([key,text])=>[text,set.list.filter(a=>sceneKey(a)===key).length,set.route+'&discipline='+encodeURIComponent(key),key]).filter(row=>row[1]);
    $('breakdownTitle').textContent=group===1?('By category'):('By discipline');
    $('breakdownUnits').hidden=group!==0;
    $('breakdownUnits').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(points))));
    const max=Math.max(...rows.map(r=>r[1]));
    const categoryAttr=group===1?'data-type':'data-discipline';
    $('collectionBars').innerHTML=rows.map(([text,n,path,key,full],i)=>
      '<a '+categoryAttr+'="'+clean(key)+'" title="'+clean(full||text)+'" href="#/'+clean(path)+'"><span>'+clean(text)+'</span><i aria-hidden="true"><i style="width:'+100*n/max+'%;animation-delay:'+i*30+'ms"></i></i><b>'+n+'</b>'+icon('M9 6l6 6-6 6')+'</a>').join('');
    const browse=$('browseCollection');
    browse.href='#/'+set.route;
    browse.innerHTML=(group===1?'Browse all '+set.list.length+' items':'Browse all '+set.list.length+' '+set.name.toLowerCase())+forward;
  }
  function choose(index,byPoint=false){
    group=index;points=byPoint;
    $('collectionTabs').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(group===i)));
    const items=sets[group].list;
    const start=['bell_jar_lung_ventilation','059_helmholtz_coils_uw','lab_032'][group];
    const featured=items.findIndex(item=>item.id===start);
    const center=Math.floor(items.length/2);
    tiles=items.map((item,i)=>{
      const slot=(i+center-featured+items.length)%items.length;
      const y=1-2*(slot+.5)/items.length;
      const angle=(slot-center)*pi*(3-Math.sqrt(5));
      const path=item.demoPoster||item.image;
      return {item,i,y,angle,ring:Math.sqrt(1-y*y),title:group?contentName(item):taskName(item),index:sheetIndex.get(path)};
    });
    yaw=pitch=0;aim=hover=caption=null;front=[];
    root.dataset.collection=String(group);
    breakdown();schedule();
  }
  $('collectionTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)choose(+b.dataset.collection)});
  $('breakdownUnits').addEventListener('click',e=>{const b=e.target.closest('button');if(b){points=!!+b.dataset.unit;breakdown()}});
  function describe(tile){
    if(!tile||caption===tile)return;
    caption=tile;
    const item=tile.item;
    const tag=group===2?sceneLabel(item):group?assetTypeLabel(item.type):dlabel(item.discipline);
    label.innerHTML='<small>'+clean(tag)+' · '+(tile.i+1)+' / '+tiles.length+'</small><strong>'+clean(tile.title)+'</strong>';
    canvas.setAttribute('aria-label',tile.title+('. Arrow keys to explore, Enter to open.'));
  }
  function open(tile){
    if(!tile)return;
    if(group)openAsset(tile.item.id);else openDetail(tile.item.id);
  }
  function step(delta){
    const tile=tiles[((aim?.tile||caption)?.i+delta+tiles.length)%tiles.length]||tiles[0];
    hover=null;
    aim={tile,yaw:yaw+Math.atan2(Math.sin(-tile.angle-yaw),Math.cos(-tile.angle-yaw)),pitch:Math.asin(tile.y)};
    describe(tile);schedule();
  }
  for(const [id,delta,name] of [['orbPrev',-1,('Previous item')],['orbNext',1,('Next item')]]){
    const b=$(id);b.innerHTML=delta>0?forward:icon('M19 12H5m6-6-6 6 6 6');
    b.setAttribute('aria-label',name);b.addEventListener('click',()=>step(delta));
  }
  label.addEventListener('click',()=>open(caption));
  canvas.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft','Enter',' '].includes(e.key))return;
    e.preventDefault();
    if(e.key.startsWith('Arrow'))step(e.key==='ArrowRight'?1:-1);else open(caption);
  });
  function playState(){
    const global=document.body.dataset.motion==='paused';
    const text=global?('Background motion paused'):paused?('Rotate globe'):('Pause globe');
    if(pause.title!==text){
      pause.disabled=global;pause.title=text;pause.setAttribute('aria-label',text);
      pause.innerHTML=paused||global?icon('M7 4l12 8-12 8Z'):icon('M9 6v12m6-12v12');
    }
    return !global&&!paused&&!drag&&!inside&&!keyboardHold;
  }
  pause.addEventListener('click',()=>{
    paused=!paused;
    if(!paused){inside=false;keyboardHold=false}
    schedule();
  });
  stage.addEventListener('pointerenter',e=>{
    if(e.pointerType!=='touch'){inside=true;keyboardHold=false}
  });
  stage.addEventListener('pointerleave',()=>{
    inside=false;keyboardHold=false;hover=null;schedule();
  });
  stage.addEventListener('keydown',e=>{
    if(['ArrowLeft','ArrowRight','Enter',' '].includes(e.key))keyboardHold=true;
  },{capture:true});
  stage.addEventListener('focusout',e=>{
    if(!stage.contains(e.relatedTarget)){keyboardHold=false;schedule()}
  });
  function hit(e){
    const box=canvas.getBoundingClientRect(),x=e.clientX-box.left-width/2,y=e.clientY-box.top-height/2;
    return front.find(t=>Math.abs(t.x-x)<t.w/2&&Math.abs(t.v-y)<t.h/2);
  }
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||!e.isPrimary)return;
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false};
    hover=aim=null;canvas.classList.add('is-dragging');
  });
  canvas.addEventListener('pointermove',e=>{
    if(drag&&e.pointerId===drag.id){
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.hypot(dx,dy)>5)drag.moved=true;
      if(drag.moved){yaw=drag.yaw+dx*5/width;pitch=clamp(drag.pitch-dy*4/height,-pi/2,pi/2)}
    }else if(e.pointerType!=='touch'){
      inside=true;hover=hit(e);canvas.classList.toggle('is-hot',!!hover);
    }
    schedule();
  });
  function release(e){
    if(!drag||e.pointerId!==drag.id)return;
    const click=!drag.moved&&e.type==='pointerup';
    drag=null;canvas.classList.remove('is-dragging');
    if(click)open(hit(e));schedule();
  }
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,release);
  canvas.addEventListener('pointerleave',()=>{
    hover=null;canvas.classList.remove('is-hot');schedule();
  });
  function resize(){
    width=canvas.clientWidth;height=canvas.clientHeight;
    const ratio=Math.min(2,devicePixelRatio||1);
    canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
    ctx.setTransform(ratio,0,0,ratio,canvas.width*.5,canvas.height*.5);
    schedule();
  }
  function draw(){
    const dark=document.body.dataset.theme==='dark',radius=Math.min(width*.421,height*.416);
    const ink=dark?'#adbed8':'#415b77',rim=dark?'#353f4c':'#fff';
    ctx.clearRect(-width/2,-height/2,width,height);
    ctx.save();
    // A light rim and two orbiting markers sit behind the photographs.
    const shell=ctx.createRadialGradient(0,0,radius*.44,0,0,radius*1.06);
    shell.addColorStop(0,dark?'#89c8ff04':'#f9fdff00');
    shell.addColorStop(.78,dark?'#5c9dc417':'#78c4ee17');
    shell.addColorStop(.96,dark?'#79cfff2e':'#92cfed40');
    shell.addColorStop(1,dark?'#bdeaff03':'#e4f6ff0f');
    ctx.fillStyle=shell;
    ctx.beginPath();ctx.arc(0,0,radius*1.06,0,2*pi);ctx.fill();
    ctx.strokeStyle=ink;ctx.lineWidth=1;
    ctx.globalAlpha=dark?.33:.24;
    const orbit=Math.min(1.31,(width/2-6)/(radius*.94));
    for(const [sx,sy,tilt] of [[1.06,1.06,0],[orbit,.43,-.41],[1.11,.69,.86],[1.05,.46,.22]]){
      ctx.beginPath();ctx.ellipse(0,0,radius*sx,radius*sy,tilt,0,pi*2);ctx.stroke();
    }
    ctx.globalAlpha=1;
    for(const a of [yaw*.56,yaw*.56+pi]){
      const x=Math.cos(a)*radius*orbit,y=Math.sin(a)*radius*.43;
      ctx.save();ctx.rotate(-.41);
      ctx.fillStyle=dark?'#a0dcff':'#1686b6';
      ctx.beginPath();ctx.arc(x,y,4,0,pi*2);ctx.fill();
      ctx.globalAlpha=.16;ctx.beginPath();ctx.arc(x,y,8,0,pi*2);ctx.fill();ctx.restore();
    }
    ctx.restore();
    const sin=Math.sin(pitch),cos=Math.cos(pitch);
    const span=radius*3.02/Math.sqrt(tiles.length);
    for(const t of tiles){
      const a=yaw+t.angle,x=Math.sin(a)*t.ring,z=Math.cos(a)*t.ring;
      t.z=z*cos+t.y*sin;
      const scale=1/(1-t.z*.15);
      t.x=x*radius*scale;t.v=(t.y*cos-z*sin)*radius*scale;
      const size=span*scale*(.81+.27*t.z);
      t.w=size*(1-.35*Math.abs(x));t.h=size*(t.item.mediaHeight/t.item.mediaWidth)*(1-.22*Math.abs(t.v/radius));
    }
    const sorted=tiles.slice().sort((a,b)=>a.z-b.z);
    const active=hover||aim?.tile||sorted.at(-1);
    describe(active);
    front=sorted.filter(t=>t.z>-.06).reverse();
    if(!aim&&active){sorted.splice(sorted.indexOf(active),1);sorted.push(active)}
    const ready=sheet.complete&&sheet.naturalWidth>0;
    for(const t of sorted){
      const focus=t===active,zoom=focus?1.22:1,w=t.w*zoom,h=t.h*zoom;
      const x=t.x-w/2,y=t.v-h/2;
      ctx.save();
      ctx.globalAlpha=focus?1:t.z<0?.055+.14*(1+t.z):Math.min(1,.43+t.z*.91);
      ctx.beginPath();ctx.roundRect(x,y,w,h,Math.max(3,w*.09));
      ctx.fillStyle=rim;
      if(t.z>.35){ctx.shadowColor=dark?'#0009':'#17283d40';ctx.shadowBlur=focus?20:8;ctx.shadowOffsetY=focus?9:4}
      ctx.fill();ctx.shadowColor='transparent';
      if(ready&&t.index!==undefined){
        const side=212,sw=side,sh=side*(t.item.mediaHeight/t.item.mediaWidth);
        ctx.save();ctx.clip();
        ctx.drawImage(sheet,t.index%16*216+2,Math.floor(t.index/16)*216+(216-sh)/2,sw,sh,x,y,w,h);
        ctx.restore();
      }
      if(focus){
        const edge=ctx.createLinearGradient(x,y,x+w,y+h);
        edge.addColorStop(0,'#3088ac');edge.addColorStop(.42,'#ddfbff');edge.addColorStop(1,'#20749d');
        ctx.strokeStyle=edge;ctx.lineWidth=3;
      }else{ctx.strokeStyle=rim;ctx.lineWidth=1.35}
      ctx.stroke();
      ctx.restore();
    }
  }
  function schedule(){
    if(visible&&!document.hidden&&!document.body.classList.contains('modal-open')&&!frame)frame=requestAnimationFrame(update);
  }
  function update(now){
    frame=0;
    if(!visible||!width||!height||document.hidden||document.body.classList.contains('modal-open'))return;
    const auto=playState(),dt=Math.min(now-last,55);
    if(auto&&!aim&&dt<33){schedule();return}
    last=now;
    if(aim){
      const k=reduced.matches?1:1-Math.exp(-dt/86);
      yaw+=(aim.yaw-yaw)*k;pitch+=(aim.pitch-pitch)*k;
      if(Math.abs(aim.yaw-yaw)+Math.abs(aim.pitch-pitch)<.001)aim=null;
    }else if(auto){yaw+=dt*.000108;pitch+=(.65*Math.sin(yaw*.96)-pitch)*(1-Math.exp(-dt/1800))}
    draw();if(auto||aim)schedule();
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting;
    if(visible){if(!sheet.src)sheet.src=atlasMedia("atlas-tiles.webp");resize()}
  },{rootMargin:'80px'}).observe(stage);
  sheet.onload=schedule;
  new MutationObserver(schedule).observe(document.body,{attributes:true,attributeFilter:['data-motion','data-theme','class']});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>{paused=reduced.matches;schedule()});
  choose(0);
}

// Each tile fits 212 px inside a 216 px cell. Index by path so reordering the catalog is safe.
const sheetIndex=new Map([
 atlasMedia("tasks/027_acid_base_titration/overview.jpg"),
 atlasMedia("tasks/001_bartons_pendulum_and_resonance/overview.jpg"),
 atlasMedia("tasks/040_bell_jar_lung_ventilation/overview.jpg"),
 atlasMedia("tasks/033_buffer_ph_adjustment_and_dilution/overview.jpg"),
 atlasMedia("tasks/028_centrifugal_separation_and_recovery/overview.jpg"),
 atlasMedia("tasks/008_liquid_levels_in_communicating_vessels/overview.jpg"),
 atlasMedia("tasks/034_copper_ion_hydration_and_dissolution/overview.jpg"),
 atlasMedia("tasks/041_culture_plate_placement_and_retrieval/overview.jpg"),
 atlasMedia("tasks/029_sodium_and_potassium_flame_colors/overview.jpg"),
 atlasMedia("tasks/009_floating_body_stability/overview.jpg"),
 atlasMedia("tasks/018_helmholtz_coils_and_compass_deflection/overview.jpg"),
 atlasMedia("tasks/002_hookes_law/overview.jpg"),
 atlasMedia("tasks/014_illuminance_versus_distance/overview.jpg"),
 atlasMedia("tasks/030_iron_ion_color_test/overview.jpg"),
 atlasMedia("tasks/031_jar_test_and_floc_settling/overview.jpg"),
 atlasMedia("tasks/003_lever_balance/overview.jpg"),
 atlasMedia("tasks/015_convex_lens_imaging_on_an_optical_bench/overview.jpg"),
 atlasMedia("tasks/004_maxwells_wheel/overview.jpg"),
 atlasMedia("tasks/042_thermal_cycler_loading_and_retrieval/overview.jpg"),
 atlasMedia("tasks/005_pendulum_length_and_period/overview.jpg"),
 atlasMedia("tasks/010_pump_speed_and_delivered_volume/overview.jpg"),
 atlasMedia("tasks/016_optical_rotation_of_water_and_sucrose/overview.jpg"),
 atlasMedia("tasks/006_cart_travel_distance_from_a_ramp/overview.jpg"),
 atlasMedia("tasks/022_salt_dissolution_with_and_without_stirring/overview.jpg"),
 atlasMedia("tasks/035_volumetric_preparation_of_saline/overview.jpg"),
 atlasMedia("tasks/036_metered_silicic_acid_preparation/overview.jpg"),
 atlasMedia("tasks/011_solid_density_by_water_displacement/overview.jpg"),
 atlasMedia("tasks/007_standing_waves_on_a_string/overview.jpg"),
 atlasMedia("tasks/043_iodine_test_for_starch/overview.jpg"),
 atlasMedia("tasks/023_temperature_and_sugar_dissolution/overview.jpg"),
 atlasMedia("tasks/032_uv_vis_standard_point_and_unknown_sample/overview.jpg"),
 atlasMedia("tasks/019_zinc_copper_galvanic_cell/overview.jpg"),
 atlasMedia("tasks/024_gas_volume_measurement_with_a_syringe/overview.jpg"),
 atlasMedia("tasks/020_solar_panel_output_versus_incidence_angle/overview.jpg"),
 atlasMedia("tasks/037_sodium_chloride_solution_by_mass_fraction/overview.jpg"),
 atlasMedia("tasks/012_hydraulic_piston_displacement/overview.jpg"),
 atlasMedia("tasks/025_boyles_law_at_constant_temperature/overview.jpg"),
 atlasMedia("tasks/044_airflow_and_water_uptake_with_a_bubble_potometer/overview.jpg"),
 atlasMedia("tasks/017_filter_transmission_with_a_projection_spectroscope/overview.jpg"),
 atlasMedia("tasks/013_rotational_viscometry_of_glycerol_samples/overview.jpg"),
 atlasMedia("tasks/045_anther_and_stigma_under_a_stereo_microscope/overview.jpg"),
 atlasMedia("tasks/038_molybdenum_blue_self_assembly/overview.jpg"),
 atlasMedia("tasks/021_unknown_resistance_with_a_wheatstone_bridge/overview.jpg"),
 atlasMedia("tasks/026_ammonia_fountain/overview.jpg"),
 atlasMedia("tasks/039_two_color_luminol_chemiluminescence/overview.jpg"),
 atlasMedia("instruments/062_incubator_labnet_i5110a.webp"),
 atlasMedia("instruments/063_workstation_airclean_ac632lfuvc.webp"),
 atlasMedia("instruments/064_workbench_treston_wb811.webp"),
 atlasMedia("instruments/065_observation_kaiser_rs2xa.webp"),
 atlasMedia("instruments/066_culture_dish_sarstedt_821473.webp"),
 atlasMedia("instruments/067_carrier_single_dish_g1.webp"),
 atlasMedia("instruments/068_incubator_hettich_hettcube600.webp"),
 atlasMedia("instruments/h2_mkii_clinometer.webp"),
 atlasMedia("instruments/h2_mkii_jockey.webp"),
 atlasMedia("instruments/h2_mkii_pontoon.webp"),
 atlasMedia("instruments/h2_mkii_trim_weight.webp"),
 atlasMedia("instruments/test_tank.webp"),
 atlasMedia("instruments/062_linear_photometry_bench_2p4m.webp"),
 atlasMedia("instruments/063_wireless_lux_meter.webp"),
 atlasMedia("instruments/066_optics_bench_pasco_ep3558.webp"),
 atlasMedia("instruments/dropper_bottle_50ml.webp"),
 atlasMedia("instruments/test_tube_18x150mm.webp"),
 atlasMedia("instruments/graduated_cylinder_10ml.webp"),
 atlasMedia("instruments/cobalt_glass_plate.webp"),
 atlasMedia("instruments/platinum_loop.webp"),
 atlasMedia("instruments/spirit_lamp_60ml.webp"),
 atlasMedia("instruments/wire_rest.webp"),
 atlasMedia("instruments/clip_bu30.webp"),
 atlasMedia("instruments/clip_lead.webp"),
 atlasMedia("instruments/copper_strip.webp"),
 atlasMedia("instruments/galvanometer_j0409.webp"),
 atlasMedia("instruments/salt_bridge_bgj001.webp"),
 atlasMedia("instruments/zinc_strip.webp"),
 atlasMedia("instruments/065_peristaltic_pump_innofluid_labq_kt15.webp"),
 atlasMedia("instruments/061_autopol_ii.webp"),
 atlasMedia("instruments/063_polarimeter_cell_saddle.webp"),
 atlasMedia("instruments/062_rudolph_type14_100mm.webp"),
 atlasMedia("instruments/banana_patch_lead_4mm_black.webp"),
 atlasMedia("instruments/banana_patch_lead_4mm_red.webp"),
 atlasMedia("instruments/piper_table_mount.webp"),
 atlasMedia("instruments/string_wave_bench_pasco_ex9952.webp"),
 atlasMedia("instruments/064_barton_pendulum_ucsb.webp"),
 atlasMedia("robots/floating_body_workcell.webp"),
 atlasMedia("labs/lab_005.webp"),
 atlasMedia("instruments/060_velp_jlt6_f105a0109.webp"),
 atlasMedia("instruments/055_maxwell_wheel_phywe_02425.webp"),
 atlasMedia("instruments/001_beaker_low_form_20ml.webp"),
 atlasMedia("instruments/001_beaker_low_form_250ml.webp"),
 atlasMedia("instruments/001_beaker_low_form_25ml.webp"),
 atlasMedia("instruments/001_beaker_low_form_pyrex_1000_100_100ml.webp"),
 atlasMedia("instruments/001_beaker_tall_form_1000ml_105mm.webp"),
 atlasMedia("instruments/003_graduated_cylinder_100ml.webp"),
 atlasMedia("instruments/005_conical_tube_rack_belart_f18722_15ml.webp"),
 atlasMedia("instruments/005_test_tube_rack_32_place_18mm.webp"),
 atlasMedia("instruments/006_glass_stirring_rod_6x200mm.webp"),
 atlasMedia("instruments/013_lever_balance_500mm.webp"),
 atlasMedia("instruments/014_hooked_mass_100g.webp"),
 atlasMedia("instruments/014_hooked_mass_50g.webp"),
 atlasMedia("instruments/015_adjustable_pendulum_jeulin_300_500mm.webp"),
 atlasMedia("instruments/016_dual_arm_lift_base_linak_lc3.webp"),
 atlasMedia("instruments/017_passive_cart_200g.webp"),
 atlasMedia("instruments/018_adjustable_ramp_600mm.webp"),
 atlasMedia("instruments/019_horizontal_track_3m.webp"),
 atlasMedia("instruments/020_hookes_law_apparatus_200g_wire0p9mm.webp"),
 atlasMedia("instruments/021_stackable_mass_50g.webp"),
 atlasMedia("instruments/022_mass_storage_box_3x50g.webp"),
 atlasMedia("instruments/023_stirring_rod_rest_6mm.webp"),
 atlasMedia("instruments/024_electronic_balance_kern_eha_500_2.webp"),
 atlasMedia("instruments/025_density_cylinder_3b_1000754_brass.webp"),
 atlasMedia("instruments/026_instrument_tray_usbeck_4760.webp"),
 atlasMedia("instruments/027_metered_sampler_5ml.webp"),
 atlasMedia("instruments/028_push_dispenser_0p05ml.webp"),
 atlasMedia("instruments/030_glass_funnel_60deg_short_stem.webp"),
 atlasMedia("instruments/032_pipettor_10ml_finntip_150mm.webp"),
 atlasMedia("instruments/032_pipettor_10ml_with_tips.webp"),
 atlasMedia("instruments/033_wash_bottle_250ml.webp"),
 atlasMedia("instruments/034_clinical_centrifuge_15ml.webp"),
 atlasMedia("instruments/035_conical_centrifuge_tube_15ml.webp"),
 atlasMedia("instruments/036_sharps_container_citotest_5600_0023_1l.webp"),
 atlasMedia("instruments/044_thermal_cycler_biorad_t100.webp"),
 atlasMedia("instruments/045_pcr_tube_0p2ml.webp"),
 atlasMedia("instruments/046_pcr_rack_96well.webp"),
 atlasMedia("instruments/047_franka_pcr_narrow_fingertip.webp"),
 atlasMedia("instruments/048_volumetric_flask_100ml.webp"),
 atlasMedia("instruments/049_magnetic_stirrer_lab_disc.webp"),
 atlasMedia("instruments/050_ph_electrode_with_holder.webp"),
 atlasMedia("instruments/051_uvvis_spectrophotometer_jenway_7305.webp"),
 atlasMedia("instruments/052_quartz_cuvette_10mm.webp"),
 atlasMedia("instruments/053_cuvette_rack_brand_759500_16cell.webp"),
 atlasMedia("instruments/054_communicating_vessels_4branch.webp"),
 atlasMedia("instruments/056_weighing_scoop_belart_f36747_0000.webp"),
 atlasMedia("instruments/057_lung_ventilation_phywe_kla_130_140.webp"),
 atlasMedia("instruments/058_bochem_11020_lab_jack.webp"),
 atlasMedia("instruments/059_helmholtz_coils_uw.webp"),
 atlasMedia("labs/lab_001.webp"),
 atlasMedia("labs/lab_002.webp"),
 atlasMedia("labs/lab_003.webp"),
 atlasMedia("labs/lab_004.webp"),
 atlasMedia("labs/lab_006.webp"),
 atlasMedia("labs/lab_007.webp"),
 atlasMedia("labs/lab_008.webp"),
 atlasMedia("labs/lab_009.webp"),
 atlasMedia("labs/lab_010.webp"),
 atlasMedia("labs/lab_011.webp"),
 atlasMedia("labs/lab_012.webp"),
 atlasMedia("labs/lab_013.webp"),
 atlasMedia("labs/lab_014.webp"),
 atlasMedia("labs/lab_015.webp"),
 atlasMedia("labs/lab_016.webp"),
 atlasMedia("labs/lab_017.webp"),
 atlasMedia("labs/lab_018.webp"),
 atlasMedia("labs/lab_019.webp"),
 atlasMedia("labs/lab_020.webp"),
 atlasMedia("labs/lab_021.webp"),
 atlasMedia("labs/lab_022.webp"),
 atlasMedia("labs/lab_023.webp"),
 atlasMedia("labs/lab_024.webp"),
 atlasMedia("labs/lab_025.webp"),
 atlasMedia("labs/lab_027.webp"),
 atlasMedia("labs/lab_028.webp"),
 atlasMedia("instruments/erlenmeyer_flask_250ml.webp"),
 atlasMedia("instruments/glass_burette_50ml_with_stand.webp"),
 atlasMedia("instruments/reagent_bottle_250ml_gl45.webp"),
 atlasMedia("instruments/timer_traceable_5004.webp"),
 atlasMedia("instruments/water_bath_thermo_precision_gp15d.webp"),
 atlasMedia("instruments/006_glass_stirring_rod_mbl_srf384.webp"),
 atlasMedia("instruments/023_stirring_rod_rest_upright_6mm.webp"),
 atlasMedia("instruments/067_solar_angle_trainer_700mm_manual.webp"),
 atlasMedia("instruments/068_gas_syringe_reaction_apparatus_100ml.webp"),
 atlasMedia("instruments/069_pasteur_dropper_150mm.webp"),
 atlasMedia("instruments/kuka_lc3_pedestal.webp"),
 atlasMedia("instruments/saline_bench_rests.webp"),
 atlasMedia("instruments/function_generator_pasco_pi8127.webp"),
 atlasMedia("instruments/graduated_cylinder_50ml.webp"),
 atlasMedia("instruments/reagent_bottle_100ml.webp"),
 atlasMedia("instruments/salt_reagent_bottle_ground_stop_500ml.webp"),
 atlasMedia("instruments/spoon_spatula_180mm.webp"),
 atlasMedia("instruments/weighing_boat_85ml.webp"),
 atlasMedia("instruments/transparent_hydraulic_bench.webp"),
 atlasMedia("instruments/pasco_td8596a_60ml.webp"),
 atlasMedia("instruments/wika_11110_160_1_6bar.webp"),
 atlasMedia("instruments/068_bubble_potometer_eisco_bi0193a.webp"),
 atlasMedia("instruments/069_benchtop_timer_traceable_5665tr.webp"),
 atlasMedia("instruments/070_table_fan_tristar_ve5923.webp"),
 atlasMedia("instruments/filter_slide_rack_2slot.webp"),
 atlasMedia("instruments/optical_filter_frame_empty_50mm.webp"),
 atlasMedia("instruments/optical_filter_frame_red_rg610_50mm.webp"),
 atlasMedia("instruments/optical_projection_spectrum_bench_thorlabs_rla600.webp"),
 atlasMedia("instruments/beaker_carrier_90mm.webp"),
 atlasMedia("instruments/brookfield_dve_lv_model_g.webp"),
 atlasMedia("instruments/kimble_valueware_54000_600.webp"),
 atlasMedia("instruments/display_dell_p2422h.webp"),
 atlasMedia("instruments/observation_pan_anther.webp"),
 atlasMedia("instruments/observation_pan_stigma.webp"),
 atlasMedia("instruments/stereo_microscope_leica_ez4_e.webp"),
 atlasMedia("instruments/retort_stand_test_tube_clamp.webp"),
 atlasMedia("instruments/test_tube_25x150mm.webp"),
 atlasMedia("instruments/zinc_granules.webp"),
 atlasMedia("instruments/eisco_ph1084e.webp"),
 atlasMedia("instruments/iec_em2832_001.webp"),
 atlasMedia("instruments/omron_a22nn_rec.webp"),
 atlasMedia("instruments/phywe_06033_00.webp"),
 atlasMedia("instruments/pomona_1508.webp"),
 atlasMedia("instruments/pomona_5934_610_black.webp"),
 atlasMedia("instruments/pomona_5934_610_red.webp"),
 atlasMedia("instruments/siglent_spd1305x.webp"),
 atlasMedia("instruments/ammonia_fountain_apparatus.webp"),
 atlasMedia("labs/lab_026.webp"),
 atlasMedia("labs/lab_030.webp"),
 atlasMedia("labs/lab_031.webp"),
 atlasMedia("labs/lab_032.webp"),
 atlasMedia("labs/lab_033.webp"),
 atlasMedia("labs/lab_034.webp"),
 atlasMedia("labs/lab_035.webp"),
 atlasMedia("labs/lab_036.webp"),
 atlasMedia("labs/lab_037.webp"),
 atlasMedia("labs/lab_029.webp"),
 atlasMedia("labs/lab_038.webp"),
 atlasMedia("labs/lab_039.webp"),
 atlasMedia("labs/lab_040.webp"),
 atlasMedia("labs/lab_041.webp"),
 atlasMedia("labs/lab_042.webp"),
 atlasMedia("labs/lab_043.webp"),
 atlasMedia("labs/lab_044.webp"),
 atlasMedia("labs/lab_045.webp"),
 atlasMedia("labs/lab_046.webp"),
 atlasMedia("labs/lab_047.webp"),
 atlasMedia("labs/lab_048.webp"),
 atlasMedia("labs/lab_049.webp"),
 atlasMedia("labs/lab_050.webp")
].map((src,i)=>[src,i]));
// Match the cropped tile exactly while the local high-resolution original decodes.
function previewStyle(entry){
  const i=sheetIndex.get(entry.demoPoster||entry.image);
  if(i===undefined)return '';
  const width=216*16,height=216*Math.ceil(sheetIndex.size/16),w=210,h=w*entry.mediaHeight/entry.mediaWidth;
  const x=216*(i%16)+(216-w)/2,y=216*Math.floor(i/16)+(216-h)/2;
  return ';--preview:'+100*x/(width-w)+'% '+100*y/(height-h)+'% / '+100*width/w+'% '+100*height/h+'% no-repeat';
}
return {rankingGroups,previewStyle,init,restore,sync,matchTask,matchAsset,sortTasks,sortAssets,taskTerms,assetTerms,taskSummary,assetSummary,sceneLabel};
})();
