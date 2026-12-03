import { useMemo,useRef } from "react";
import { useFrame,useThree } from "@react-three/fiber";
import { Float,Html } from "@react-three/drei";
import * as THREE from "three";
const ITEMS=[{id:"home",label:"ORIGIN",color:"#b9d7c7",angle:-Math.PI/2},{id:"work",label:"WORK",color:"#d4b68d",angle:-Math.PI/2+Math.PI*2/5},{id:"process",label:"PROCESS",color:"#a9c5c0",angle:-Math.PI/2+Math.PI*4/5},{id:"about",label:"ABOUT",color:"#d0c9b8",angle:-Math.PI/2+Math.PI*6/5},{id:"contact",label:"CONTACT",color:"#c5a77f",angle:-Math.PI/2+Math.PI*8/5}];
function Crystal({active}){
const root=useRef(),core=useRef(),ring1=useRef(),ring2=useRef(),drag=useRef({down:false,x:0,y:0,vx:0,vy:0}),{pointer}=useThree();
useFrame((s,delta)=>{const dt=Math.min(delta,.033),t=s.clock.elapsedTime,d=drag.current;if(!root.current)return;const tx=d.down?d.vy:pointer.y*.16+Math.sin(t*.25)*.035,ty=d.down?d.vx:pointer.x*.22+t*.075;root.current.rotation.x+=(tx-root.current.rotation.x)*(1-Math.exp(-5.5*dt));root.current.rotation.y+=(ty-root.current.rotation.y)*(1-Math.exp(-5.5*dt));if(!d.down){d.vx*=Math.exp(-2.2*dt);d.vy*=Math.exp(-2.2*dt)}core.current.rotation.y=-t*.32;core.current.rotation.x=Math.sin(t*.55)*.13;core.current.scale.setScalar(1+Math.sin(t*1.6)*.025);ring1.current.rotation.z=t*.12;ring2.current.rotation.x=.8+Math.sin(t*.32)*.08});
const down=e=>{e.stopPropagation();drag.current.down=true;drag.current.x=e.clientX;drag.current.y=e.clientY;e.target.setPointerCapture?.(e.pointerId)},move=e=>{const d=drag.current;if(!d.down)return;d.vx=THREE.MathUtils.clamp(d.vx+(e.clientX-d.x)*.006,-.9,.9);d.vy=THREE.MathUtils.clamp(d.vy+(e.clientY-d.y)*.006,-.8,.8);d.x=e.clientX;d.y=e.clientY},up=()=>{drag.current.down=false};
return <group ref={root}><group onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerOut={up}>
<mesh castShadow><cylinderGeometry args={[.96,.96,1.58,6,1,false,Math.PI/6]}/><meshPhysicalMaterial color="#a8c9bb" metalness={.18} roughness={.12} transmission={.68} thickness={1.2} ior={1.45} clearcoat={1} transparent opacity={.82}/></mesh>
<mesh scale={[1.015,1.015,1.015]}><cylinderGeometry args={[.96,.96,1.58,6,1,true,Math.PI/6]}/><meshBasicMaterial color="#b8d8c8" wireframe transparent opacity={.22}/></mesh>
<mesh ref={core} scale={.58}><icosahedronGeometry args={[1,2]}/><meshPhysicalMaterial color="#6bc99b" emissive="#16875c" emissiveIntensity={1.5} metalness={.25} roughness={.16} clearcoat={1}/></mesh>
<mesh scale={.19}><icosahedronGeometry args={[1,1]}/><meshBasicMaterial color="#e4f6d9"/></mesh>
<mesh ref={ring1} rotation={[.7,.2,.35]} scale={1.38}><torusGeometry args={[1.05,.018,10,120]}/><meshStandardMaterial color="#d3b58d" metalness={.88} roughness={.2}/></mesh>
<mesh ref={ring2} rotation={[1.1,-.55,-.2]} scale={1.55}><torusGeometry args={[1.08,.012,10,120]}/><meshPhysicalMaterial color="#a9c8bd" metalness={.3} roughness={.12} transmission={.3} thickness={.4}/></mesh>
</group><pointLight intensity={active==="home"?2.4:1.8} color="#54d99a" distance={3.8}/></group>;
}
function OrbitNavigation({active,onNavigate}){
const group=useRef(),nodes=useRef([]),{pointer}=useThree(),data=useMemo(()=>ITEMS,[]);
useFrame((s,delta)=>{const dt=Math.min(delta,.033),t=s.clock.elapsedTime;if(group.current)group.current.rotation.y+=(pointer.x*.035-group.current.rotation.y)*(1-Math.exp(-2*dt));data.forEach((item,i)=>{const node=nodes.current[i];if(!node)return;const selected=active===item.id,a=item.angle+t*.075,r=selected?2.48:2.72,target=new THREE.Vector3(Math.cos(a)*r,Math.sin(a)*1.7,Math.sin(a)*.42+(selected?.5:0)+(node.userData.hover?.22:0));node.position.lerp(target,1-Math.exp(-(selected?5.5:3.2)*dt));const scale=selected?1.27:(node.userData.hover?1.13:1);node.scale.lerp(new THREE.Vector3(scale,scale,scale),1-Math.exp(-6*dt));node.rotation.y+=dt*.16})});
return <group ref={group}><mesh position={[0,0,-.35]}><torusGeometry args={[2.78,.006,6,180]}/><meshBasicMaterial color="#b89a72" transparent opacity={.28}/></mesh>{data.map((item,i)=><group key={item.id} ref={el=>nodes.current[i]=el} position={[Math.cos(item.angle)*2.72,Math.sin(item.angle)*1.7,0]}>
<mesh onClick={e=>{e.stopPropagation();onNavigate(item.id)}} onPointerOver={e=>{e.stopPropagation();nodes.current[i].userData.hover=true;document.body.style.cursor="pointer"}} onPointerOut={()=>{nodes.current[i].userData.hover=false;document.body.style.cursor="auto"}}><icosahedronGeometry args={[.19,1]}/><meshPhysicalMaterial color={item.color} metalness={.62} roughness={.19} clearcoat={1} emissive={active===item.id?"#6c9e80":"#000000"} emissiveIntensity={active===item.id?.65:0}/></mesh>
<mesh scale={1.55}><sphereGeometry args={[.19,16,16]}/><meshBasicMaterial color={item.color} transparent opacity={active===item.id?.15:.055}/></mesh>
<Html center distanceFactor={9} position={[0,-.36,0]} style={{pointerEvents:"none",whiteSpace:"nowrap"}}><span className={`orbit-label ${active===item.id?"selected":""}`}>{item.label}</span></Html></group>)}</group>;
}
export default function KineticScene({active,onNavigate}){return <><Float speed={.7} rotationIntensity={.025} floatIntensity={.07}><Crystal active={active}/></Float><OrbitNavigation active={active} onNavigate={onNavigate}/></>}
