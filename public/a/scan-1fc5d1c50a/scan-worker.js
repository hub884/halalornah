importScripts('./scan-core.js');let a;onmessage=e=>{const{id,b,w,h,opt}=e.data,t=performance.now();let r=null;try{a=ScanCore.toGray(new Uint8ClampedArray(b),a);r=ScanCore.decode(a,w,h,opt);}catch(c){r=null;}
postMessage({id,r,ms:performance.now()-t});};
