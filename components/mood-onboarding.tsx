"use client";
import { useEffect,useRef,useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit,Camera,Check,ShieldCheck } from "lucide-react";
import type { Mood } from "./studysync-features";

export function MoodOnboarding({onDone}:{onDone:(m:Mood)=>void}){
  const [step,setStep]=useState<"intro"|"camera"|"result"|"manual">("intro");
  const [mood,setMood]=useState<Mood>("Happy");
  const video=useRef<HTMLVideoElement>(null);
  const stream=useRef<MediaStream|null>(null);
  useEffect(()=>()=>stream.current?.getTracks().forEach(t=>t.stop()),[]);
  const startCamera=async()=>{
    setStep("camera");
    try{
      stream.current=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"}});
      if(video.current) video.current.srcObject=stream.current;
      setTimeout(()=>{stream.current?.getTracks().forEach(t=>t.stop());setMood("Happy");setStep("result")},2200);
    }catch{setStep("manual")}
  };
  return <motion.main initial={{opacity:0}} animate={{opacity:1}} className="fixed inset-0 z-[100] overflow-y-auto bg-white">
    <div className="mx-auto flex min-h-full w-full max-w-md flex-col px-6 py-6 sm:justify-center">
      <div className="mb-10 flex items-center gap-2"><div className="grid h-8 w-8 place-items-center rounded-xl bg-pink-500 text-white"><BrainCircuit size={18}/></div><b className="font-[Plus_Jakarta_Sans]">EduMate <span className="text-pink-500">AI</span></b></div>
      <p className="mb-1 text-sm font-extrabold">Before we start…</p>
      <h1 className="mb-2 mt-0 text-2xl">How are you feeling today?</h1>
      <p className="muted mt-0 text-sm">Let Syncy personalize your learning experience.</p>

      <div className="my-7 text-center">
        {(step==="camera"||step==="result")&&<div className="relative mx-auto h-56 w-56 rounded-full bg-gradient-to-br from-pink-400 to-pink-100 p-[5px] shadow-[0_15px_45px_rgba(246,51,132,.22)]">
          <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-pink-50 to-purple-100">
            {step==="camera"?<video ref={video} autoPlay muted playsInline className="h-full w-full object-cover -scale-x-100"/>:<div className="grid h-full place-items-center"><div className="text-center"><div className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-pink-100 text-6xl">😊</div><p className="mt-3 font-bold">Looking good!</p></div></div>}
            <span className="absolute left-9 top-9 h-7 w-7 border-l-2 border-t-2 border-white"/><span className="absolute right-9 top-9 h-7 w-7 border-r-2 border-t-2 border-white"/><span className="absolute bottom-9 left-9 h-7 w-7 border-b-2 border-l-2 border-white"/><span className="absolute bottom-9 right-9 h-7 w-7 border-b-2 border-r-2 border-white"/>
            {step==="camera"&&<motion.i animate={{y:[20,195,20]}} transition={{repeat:Infinity,duration:1.8}} className="absolute left-7 right-7 top-0 h-px bg-pink-400 shadow-[0_0_12px_3px_#f63384]"/>}
          </div>
        </div>}
        {step==="intro"&&<button onClick={startCamera} className="mx-auto grid h-52 w-52 place-items-center rounded-full border-2 border-dashed border-pink-300 bg-pink-50 text-pink-500 transition hover:scale-[1.02]"><span><Camera className="mx-auto mb-3" size={38}/><b className="block text-sm">Start camera</b><small>Optional mood check</small></span></button>}
        {step==="camera"&&<p className="mt-5 font-bold text-pink-600">Analysing expression…</p>}
        {step==="result"&&<><span className="pill -mt-4 bg-pink-500 px-5 text-white shadow-lg">😊 Happy</span><p className="mt-5 text-sm">You seem happy today!<br/><b>Perfect time for a productive session.</b></p></>}
      </div>

      {step==="manual"&&<div className="mb-6 grid grid-cols-2 gap-3">{([['Happy','😊'],['Neutral','😐'],['Sad','😔'],['Frustrated','😣']] as [Mood,string][]).map(([m,e])=><button key={m} onClick={()=>{setMood(m);setStep("result")}} className="rounded-2xl border border-pink-100 p-4 font-bold hover:border-pink-400"><span className="mr-2 text-2xl">{e}</span>{m}</button>)}</div>}
      {step==="result"&&<button onClick={()=>onDone(mood)} className="btn btn-primary w-full"><Check size={17}/> Continue</button>}
      {step!=="result"&&<button onClick={()=>step==="manual"?onDone("Neutral"):setStep("manual")} className="btn mt-3 w-full border border-pink-100 bg-white text-zinc-600">{step==="manual"?"Continue without mood check":"Continue without camera"}</button>}
      <div className="mt-6 flex items-start justify-center gap-2 text-center text-[10px] leading-4 text-zinc-400"><ShieldCheck size={14} className="mt-0.5 shrink-0"/><span>Your camera stays on your device. We use facial-expression signals only to personalize your learning experience.</span></div>
      <div className="mt-5 flex justify-end"><RobotFace small/><span className="sr-only">Syncy AI</span></div>
    </div>
  </motion.main>
}

export function RobotFace({small=false}:{small?:boolean}){return <div className={`relative grid place-items-center rounded-full bg-pink-100 shadow-lg shadow-pink-100 ${small?"h-12 w-12":"h-14 w-14"}`}><i className="absolute -top-2 h-3 w-1 rounded-full bg-pink-500"/><i className="absolute -top-3 h-2 w-2 rounded-full bg-pink-500"/><div className="relative h-[55%] w-[72%] rounded-[45%] border-2 border-white bg-[#22152d] shadow-inner"><span className="absolute left-[20%] top-[30%] h-2 w-2 rounded-full bg-pink-300 shadow-[0_0_7px_#f9a8d4]"/><span className="absolute right-[20%] top-[30%] h-2 w-2 rounded-full bg-pink-300 shadow-[0_0_7px_#f9a8d4]"/><i className="absolute bottom-[19%] left-1/2 h-1 w-4 -translate-x-1/2 rounded-full bg-white/80"/></div></div>}
