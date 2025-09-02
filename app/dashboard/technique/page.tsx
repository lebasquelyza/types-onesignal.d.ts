'use client'
import { useEffect,useRef,useState } from 'react'
import * as posedetection from '@tensorflow-models/pose-detection'
import '@tensorflow/tfjs-backend-webgl'
import { PlanGate } from '@/components/PlanGate'
export default function Technique(){const v=useRef<HTMLVideoElement>(null);const c=useRef<HTMLCanvasElement>(null);const [status,setStatus]=useState('Idle');const [tips,setTips]=useState<string[]>([]);const d=useRef<any>(null);
useEffect(()=>{(async()=>{try{setStatus('Chargement du modèle...');await (await import('@tensorflow/tfjs')).setBackend('webgl');d.current=await posedetection.createDetector(posedetection.SupportedModels.MoveNet,{modelType:'Thunder'});setStatus('Autoriser la caméra...');const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user'}});if(v.current){v.current.srcObject=stream;await v.current.play()}setStatus('Analyse en cours...');requestAnimationFrame(loop)}catch(e:any){setStatus('Error: '+e.message)}})();return()=>{const tracks=(v.current?.srcObject as MediaStream|null)?.getTracks();tracks?.forEach(t=>t.stop())}},[])
async function loop(){if(!v.current||!c.current||!d.current)return;const poses=await d.current.estimatePoses(v.current);const ctx=c.current.getContext('2d')!;c.current.width=v.current.videoWidth;c.current.height=v.current.videoHeight;ctx.drawImage(v.current,0,0,c.current.width,c.current.height);const T:string[]=[];if(poses[0]){const kp=Object.fromEntries(poses[0].keypoints.map((k:any)=>[k.name,k]));function ang(A:any,B:any,C:any){const ab=[A.x-B.x,A.y-B.y],cb=[C.x-B.x,C.y-B.y];const dot=ab[0]*cb[0]+ab[1]*cb[1];const mab=Math.hypot(ab[0],ab[1]),mcb=Math.hypot(cb[0],cb[1]);return Math.acos(dot/(mab*mcb))*180/Math.PI}if(kp['left_knee']&&kp['left_hip']&&kp['left_ankle']){const a=ang(kp['left_hip'],kp['left_knee'],kp['left_ankle']);if(a<70)T.push('Évite de trop plier les genoux.');if(a>160)T.push('Fléchis un peu plus pour activer les quadriceps/fessiers.');ctx.fillStyle='white';ctx.font='16px sans-serif';ctx.fillText('Angle genou (g): '+a.toFixed(0)+'°',10,20)}}setTips(T.slice(0,3));requestAnimationFrame(loop)}
return (<div className='space-y-4'>
  <PlanGate minPlan='plus'>
    <h1 className='text-2xl font-semibold'>Technique (IA)</h1>
    <p className='text-sm opacity-70'>{status}</p>
    <div className='grid md:grid-cols-2 gap-4'>
      <video ref={v} className='w-full rounded-2xl shadow' playsInline muted />
      <canvas ref={c} className='w-full rounded-2xl shadow' />
    </div>
    {tips.length>0 && <div className='card p-4'><h2 className='font-semibold mb-2'>Conseils</h2><ul className='list-disc pl-5'>{tips.map((t,i)=><li key={i}>{t}</li>)}</ul></div>}
    <p className='text-sm opacity-70'>Démo éducative. Pour des conseils médicaux, consulte un pro.</p>
  </PlanGate>
  <PlanGate minPlan='premium'>
    <div className='card p-4'>
      <h2 className='font-semibold mb-2'>Correction vidéo (Premium)</h2>
      <p>Charge une vidéo pour une analyse plus détaillée.</p>
      <input type='file' accept='video/*' className='border p-2 rounded w-full' />
    </div>
  </PlanGate>
</div>)}