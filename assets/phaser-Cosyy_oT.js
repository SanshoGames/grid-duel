import{t as e}from"./rolldown-runtime-Dl_DZoUm.js";import{C as t,K as n,S as r,_ as i,at as a,b as o,d as s,g as c,h as l,i as u,j as d,n as f,q as p,r as m,st as h,t as g,ut as _,v,y}from"./phaser-BdvwggRl.js";import{P as b,R as x,S,d as C,h as w,m as T,n as E,t as D,w as O,z as k}from"./phaser-tfA4Mbnq.js";import{T as A,_ as j,f as M,g as N,t as P}from"./phaser-BpDHce93.js";import{B as F,P as I,V as L,i as R,n as z,o as B,t as V,z as ee}from"./phaser-BMGUrSF4.js";import{T as H,d as U,t as W}from"./phaser-I1kKegzB.js";import{C as G,E as te,S as K,T as q,a as ne,i as re,n as ie,o as ae,r as oe,s as se,t as ce,w as J,y as le}from"./phaser-Dav_OqAH.js";import{t as ue}from"./phaser-Ccd_udvt.js";var Y=e((()=>{typeof HTMLVideoElement<`u`&&!(`requestVideoFrameCallback`in HTMLVideoElement.prototype)&&`getVideoPlaybackQuality`in HTMLVideoElement.prototype&&(HTMLVideoElement.prototype._rvfcpolyfillmap={},HTMLVideoElement.prototype.requestVideoFrameCallback=function(e){let t=performance.now(),n=this.getVideoPlaybackQuality(),r=this.mozPresentedFrames||this.mozPaintedFrames||n.totalVideoFrames-n.droppedVideoFrames,i=(a,o)=>{let s=this.getVideoPlaybackQuality(),c=this.mozPresentedFrames||this.mozPaintedFrames||s.totalVideoFrames-s.droppedVideoFrames;if(c>r){let r=this.mozFrameDelay||s.totalFrameDelay-n.totalFrameDelay||0,i=o-a;e(o,{presentationTime:o+r*1e3,expectedDisplayTime:o+i,width:this.videoWidth,height:this.videoHeight,mediaTime:Math.max(0,this.currentTime||0)+i/1e3,presentedFrames:c,processingDuration:r}),delete this._rvfcpolyfillmap[t]}else this._rvfcpolyfillmap[t]=requestAnimationFrame(e=>i(o,e))};return this._rvfcpolyfillmap[t]=requestAnimationFrame(e=>i(t,e)),t},HTMLVideoElement.prototype.cancelVideoFrameCallback=function(e){cancelAnimationFrame(this._rvfcpolyfillmap[e]),delete this._rvfcpolyfillmap[e]})})),X=e(((e,t)=>{t.exports={SKIP_CHECK:-1,NORMAL:0,ADD:1,MULTIPLY:2,SCREEN:3,OVERLAY:4,DARKEN:5,LIGHTEN:6,COLOR_DODGE:7,COLOR_BURN:8,HARD_LIGHT:9,SOFT_LIGHT:10,DIFFERENCE:11,EXCLUSION:12,HUE:13,SATURATION:14,COLOR:15,LUMINOSITY:16,ERASE:17,SOURCE_IN:18,SOURCE_OUT:19,SOURCE_ATOP:20,DESTINATION_OVER:21,DESTINATION_IN:22,DESTINATION_OUT:23,DESTINATION_ATOP:24,LIGHTER:25,COPY:26,XOR:27}})),de=e(((e,t)=>{t.exports={DEFAULT:0,LINEAR:0,NEAREST:1}})),fe=e(((e,t)=>{var n=x(),r=ee(),i=new n({initialize:function(e,t,n,r,i,a,o,s,c,l,u,d,f){f===void 0&&(f=!0),this.renderer=e,this.webGLTexture=null,this.isRenderTexture=!1,this.mipLevel=t,this.minFilter=n,this.magFilter=r,this.wrapT=i,this.wrapS=a,this.format=o,this.pixels=s,this.width=c,this.height=l,this.pma=u??!0,this.forceSize=!!d,this.flipY=!!f,this.__SPECTOR_Metadata={},this.batchUnit=-1,this.needsMipmapRegeneration=!1,this.createResource()},createResource:function(){var e=this.renderer.gl;if(!e.isContextLost()){if(this.pixels instanceof i)this.webGLTexture=this.pixels.webGLTexture;else{var t=e.createTexture();t.__SPECTOR_Metadata=this.__SPECTOR_Metadata,this.webGLTexture=t,this._processTexture()}}},resize:function(e,t){if(this.width!==e||this.height!==t){this.width=e,this.height=t;var n=this.renderer,i=n.gl,a=r(e,t);a?(this.wrapS=i.REPEAT,this.wrapT=i.REPEAT):(this.wrapS=i.CLAMP_TO_EDGE,this.wrapT=i.CLAMP_TO_EDGE),this.minFilter=a&&n.mipmapFilter&&(!this.isRenderTexture||n.config.mipmapRegeneration)?n.mipmapFilter:n.config.antialias?i.LINEAR:i.NEAREST,this._processTexture()}},update:function(e,t,n,r,i,a,o,s,c){t!==0&&n!==0&&(this.pixels=e,this.width=t,this.height=n,this.flipY=r,this.wrapS=i,this.wrapT=a,this.minFilter=o,this.magFilter=s,this.format=c,this._processTexture())},_processTexture:function(){var e=this.renderer.gl;this.renderer.glTextureUnits.bind(this,0),this.renderer.glWrapper.updateTexturing({texturing:{flipY:this.flipY,premultiplyAlpha:this.pma}}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,this.minFilter),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,this.magFilter),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,this.wrapS),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,this.wrapT);var t=this.pixels,n=this.mipLevel,r=this.width,i=this.height,a=this.format;if(t==null)e.texImage2D(e.TEXTURE_2D,n,a,r,i,0,a,e.UNSIGNED_BYTE,null),this.generateMipmap();else if(t.compressed){r=t.width,i=t.height;for(var o=0;o<t.mipmaps.length;o++)e.compressedTexImage2D(e.TEXTURE_2D,o,t.internalFormat,t.mipmaps[o].width,t.mipmaps[o].height,0,t.mipmaps[o].data)}else t instanceof Uint8Array?(e.texImage2D(e.TEXTURE_2D,n,a,r,i,0,a,e.UNSIGNED_BYTE,t),this.generateMipmap()):(this.forceSize||(r=t.width,i=t.height),e.texImage2D(e.TEXTURE_2D,n,a,a,e.UNSIGNED_BYTE,t),this.generateMipmap())},isMipmap:function(){var e=this.minFilter,t=this.renderer.gl;return e===t.NEAREST_MIPMAP_NEAREST||e===t.LINEAR_MIPMAP_NEAREST||e===t.LINEAR_MIPMAP_LINEAR||e===t.NEAREST_MIPMAP_LINEAR},generateMipmap:function(){this.needsMipmapRegeneration=!1;var e=this.renderer.gl;this.isMipmap()&&r(this.width,this.height)&&e.generateMipmap(e.TEXTURE_2D)},spectorMetadata:{get:function(){return this.__SPECTOR_Metadata},set:function(e){this.__SPECTOR_Metadata=e,this.webGLTexture.__SPECTOR_Metadata=e}},destroy:function(){this.webGLTexture!==null&&(this.pixels instanceof i||this.renderer.gl.deleteTexture(this.webGLTexture),this.pixels=null,this.webGLTexture=null,this.renderer=null)}});t.exports=i})),Z=e(((e,t)=>{var n=A(),r=[],i=new n,a=function(e){var t=r[e];if(!t){var n=`uLights[`+e+`].`;t={position:n+`position`,color:n+`color`,intensity:n+`intensity`,radius:n+`radius`,direction:n+`direction`,cone:n+`cone`},r[e]=t}return t};t.exports={getTintFromFloats:function(e,t,n,r){var i=e*255&255,a=t*255&255,o=n*255&255;return((r*255&255)<<24|i<<16|a<<8|o)>>>0},getTintAppendFloatAlpha:function(e,t){return((t*255&255)<<24|e)>>>0},getTintAppendFloatAlphaAndSwap:function(e,t){var n=e>>16&255,r=e>>8&255,i=e&255;return((t*255&255)<<24|i<<16|r<<8|n)>>>0},getFloatsFromUintRGB:function(e){var t=e>>16&255,n=e>>8&255,r=e&255;return[t/255,n/255,r/255]},checkShaderMax:function(e,t){var n=Math.min(16,e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS));return!t||t===-1?n:Math.min(n,t)},updateLightingUniforms:function(e,t,n,r,o,s,c,l){var u=t.camera,d=u.scene.sys.lights;if(d&&d.active){var f=d.getLights(u),p=f.length,m=d.ambientColor,h=t.height;if(e){n.setUniform(`uNormSampler`,r),n.setUniform(`uCamera`,[u.x,u.y,u.rotation,u.zoom]),n.setUniform(`uAmbientLightColor`,[m.r,m.g,m.b]),n.setUniform(`uLightCount`,p);for(var g=i,_=0;_<p;_++){var v=f[_].light,y=v.color,b=a(_);g.copyWithScrollFactorFrom(u.matrixCombined,u.scrollX,u.scrollY,v.scrollFactorX,v.scrollFactorY),g.transformPoint(v.x,v.y,o);var x=o.x,S=h-o.y;if(n.setUniform(b.position,[x,S,v.z*u.zoom]),n.setUniform(b.color,[y.r,y.g,y.b]),n.setUniform(b.intensity,v.intensity),n.setUniform(b.radius,v.radius),v.coneEnabled){g.transformPoint(v.x+Math.cos(v.coneRotation),v.y+Math.sin(v.coneRotation),o);var C=o.x-x,w=h-o.y-S,T=Math.sqrt(C*C+w*w);T===0?(C=1,w=0):(C/=T,w/=T),n.setUniform(b.direction,[C,w]),n.setUniform(b.cone,[Math.cos(v.coneOuterAngle*.5),Math.cos(v.coneInnerAngle*.5),1])}else n.setUniform(b.direction,[1,0]),n.setUniform(b.cone,[-1,1,0])}s&&(n.setUniform(`uDiffuseFlatThreshold`,l*3),n.setUniform(`uPenumbra`,c))}else for(n.removeUniform(`uNormSampler`),n.removeUniform(`uCamera`),n.removeUniform(`uAmbientLightColor`),n.removeUniform(`uLightCount`),n.removeUniform(`uPenumbra`),n.removeUniform(`uDiffuseFlatThreshold`),_=0;_<p;_++)b=a(_),n.removeUniform(b.position),n.removeUniform(b.color),n.removeUniform(b.intensity),n.removeUniform(b.radius),n.removeUniform(b.direction),n.removeUniform(b.cone)}}}})),pe=e(((e,t)=>{t.exports={MULTIPLY:0,FILL:1,ADD:2,SCREEN:4,OVERLAY:5,HARD_LIGHT:6,MULTIPLY_TWO:7,MULTIPLY_ADD:8}})),me=e(((e,t)=>{var n={},r={},i={};i.register=function(e,t,r,i){i===void 0&&(i=!1),n[e]={plugin:t,mapping:r,custom:i}},i.registerCustom=function(e,t,n,i){r[e]={plugin:t,mapping:n,data:i}},i.hasCore=function(e){return n.hasOwnProperty(e)},i.hasCustom=function(e){return r.hasOwnProperty(e)},i.getCore=function(e){return n[e]},i.getCustom=function(e){return r[e]},i.getCustomClass=function(e){return r.hasOwnProperty(e)?r[e].plugin:null},i.remove=function(e){n.hasOwnProperty(e)&&delete n[e]},i.removeCustom=function(e){r.hasOwnProperty(e)&&delete r[e]},i.destroyCorePlugins=function(){for(var e in n)n.hasOwnProperty(e)&&delete n[e]},i.destroyCustomPlugins=function(){for(var e in r)r.hasOwnProperty(e)&&delete r[e]},t.exports=i})),he=e(((e,t)=>{var n={Global:[`game`,`anims`,`cache`,`plugins`,`registry`,`scale`,`sound`,`textures`,`renderer`],CoreScene:[`EventEmitter`,`CameraManager`,`GameObjectCreator`,`GameObjectFactory`,`ScenePlugin`,`DisplayList`,`UpdateList`],DefaultScene:[`Clock`,`DataManagerPlugin`,`InputPlugin`,`Loader`,`TweenManager`,`LightsPlugin`]};typeof PLUGIN_CAMERA3D&&n.DefaultScene.push(`CameraManager3D`),typeof PLUGIN_FBINSTANT&&n.Global.push(`facebook`),t.exports=n})),ge=e(((e,t)=>{var r=h(),i=n(),a=S();t.exports=function(e,t){var n=a(t,`callback`),o=a(t,`type`,`image/png`),s=a(t,`encoder`,.92),c=Math.abs(Math.round(a(t,`x`,0))),l=Math.abs(Math.round(a(t,`y`,0))),u=Math.floor(a(t,`width`,e.width)),d=Math.floor(a(t,`height`,e.height));if(a(t,`getPixel`,!1)){var f=e.getContext(`2d`,{willReadFrequently:!1}).getImageData(c,l,1,1).data;n.call(null,new i(f[0],f[1],f[2],f[3]))}else if(c!==0||l!==0||u!==e.width||d!==e.height){var p=r.createWebGL(this,u,d),m=p.getContext(`2d`,{willReadFrequently:!0});u>0&&d>0&&m.drawImage(e,c,l,u,d,0,0,u,d);var h=new Image;h.onerror=function(){n.call(null),r.remove(p)},h.onload=function(){n.call(null,h),r.remove(p)},h.src=p.toDataURL(o,s)}else{var g=new Image;g.onerror=function(){n.call(null)},g.onload=function(){n.call(null,g)},g.src=e.toDataURL(o,s)}}})),_e=e(((e,t)=>{t.exports=`losewebgl`})),ve=e(((e,t)=>{t.exports=`postrender`})),ye=e(((e,t)=>{t.exports=`prerender`})),be=e(((e,t)=>{t.exports=`prerenderclear`})),xe=e(((e,t)=>{t.exports=`render`})),Se=e(((e,t)=>{t.exports=`resize`})),Ce=e(((e,t)=>{t.exports=`restorewebgl`})),we=e(((e,t)=>{t.exports=`setparalleltextureunits`})),Te=e(((e,t)=>{t.exports={LOSE_WEBGL:_e(),POST_RENDER:ve(),PRE_RENDER:ye(),PRE_RENDER_CLEAR:be(),RENDER:xe(),RESIZE:Se(),RESTORE_WEBGL:Ce(),SET_PARALLEL_TEXTURE_UNITS:we()}})),Ee=e(((e,t)=>{var n=X(),r=a();t.exports=function(){var e=[],t=r.supportNewBlendModes,i=`source-over`;return e[n.NORMAL]=i,e[n.ADD]=`lighter`,e[n.MULTIPLY]=t?`multiply`:i,e[n.SCREEN]=t?`screen`:i,e[n.OVERLAY]=t?`overlay`:i,e[n.DARKEN]=t?`darken`:i,e[n.LIGHTEN]=t?`lighten`:i,e[n.COLOR_DODGE]=t?`color-dodge`:i,e[n.COLOR_BURN]=t?`color-burn`:i,e[n.HARD_LIGHT]=t?`hard-light`:i,e[n.SOFT_LIGHT]=t?`soft-light`:i,e[n.DIFFERENCE]=t?`difference`:i,e[n.EXCLUSION]=t?`exclusion`:i,e[n.HUE]=t?`hue`:i,e[n.SATURATION]=t?`saturation`:i,e[n.COLOR]=t?`color`:i,e[n.LUMINOSITY]=t?`luminosity`:i,e[n.ERASE]=`destination-out`,e[n.SOURCE_IN]=`source-in`,e[n.SOURCE_OUT]=`source-out`,e[n.SOURCE_ATOP]=`source-atop`,e[n.DESTINATION_OVER]=`destination-over`,e[n.DESTINATION_IN]=`destination-in`,e[n.DESTINATION_OUT]=`destination-out`,e[n.DESTINATION_ATOP]=`destination-atop`,e[n.LIGHTER]=`lighter`,e[n.COPY]=`copy`,e[n.XOR]=`xor`,e}})),De=e(((e,t)=>{var n=d(),i=ge(),a=x(),o=_(),s=ue(),c=Te(),l=Ee(),u=J(),f=G(),p=r(),m=A();t.exports=new a({Extends:s,initialize:function(e){s.call(this);var t=e.config;this.config={clearBeforeRender:t.clearBeforeRender,backgroundColor:t.backgroundColor,antialias:t.antialias,roundPixels:t.roundPixels,transparent:t.transparent},this.game=e,this.type=o.CANVAS,this.drawCount=0,this.width=0,this.height=0,this.gameCanvas=e.canvas;var n={alpha:t.transparent,desynchronized:t.desynchronized,willReadFrequently:!1};this.gameContext=t.context?t.context:this.gameCanvas.getContext(`2d`,n),this.currentContext=this.gameContext,this.antialias=t.antialias,this.blendModes=l(),this.snapshotState={x:0,y:0,width:1,height:1,getPixel:!1,callback:null,type:`image/png`,encoder:.92},this._tempMatrix1=new m,this._tempMatrix2=new m,this._tempMatrix3=new m,this.isBooted=!1,this.init()},init:function(){var e=this.game;e.events.once(p.BOOT,function(){var e=this.config;if(!e.transparent){var t=this.gameContext,n=this.gameCanvas;t.fillStyle=e.backgroundColor.rgba,t.fillRect(0,0,n.width,n.height)}},this),e.textures.once(f.READY,this.boot,this)},boot:function(){var e=this.game,t=e.scale.baseSize;this.width=t.width,this.height=t.height,this.isBooted=!0,e.scale.on(u.RESIZE,this.onResize,this),this.resize(t.width,t.height)},onResize:function(e,t){(t.width!==this.width||t.height!==this.height)&&this.resize(t.width,t.height)},resize:function(e,t){this.width=e,this.height=t,this.emit(c.RESIZE,e,t)},resetTransform:function(){this.currentContext.setTransform(1,0,0,1,0,0)},setBlendMode:function(e){return this.currentContext.globalCompositeOperation=e,this},setContext:function(e){return this.currentContext=e||this.gameContext,this},setAlpha:function(e){return this.currentContext.globalAlpha=e,this},preRender:function(){var e=this.gameContext,t=this.config,n=this.width,r=this.height;e.globalAlpha=1,e.globalCompositeOperation=`source-over`,e.setTransform(1,0,0,1,0,0),this.emit(c.PRE_RENDER_CLEAR),t.clearBeforeRender&&(e.clearRect(0,0,n,r),t.transparent||(e.fillStyle=t.backgroundColor.rgba,e.fillRect(0,0,n,r))),e.save(),this.drawCount=0,this.emit(c.PRE_RENDER)},render:function(e,t,r){var i=t.length;this.emit(c.RENDER,e,r);var a=r.x,o=r.y,s=r.width,l=r.height,u=e.sys.context;u.save(),this.game.scene.customViewports&&(u.beginPath(),u.rect(a,o,s,l),u.clip()),r.emit(n.PRE_RENDER,r),this.currentContext=u;var d=r.mask;d&&d.preRenderCanvas(this,null,r._maskCamera),r.transparent||(u.fillStyle=r.backgroundColor.rgba,u.fillRect(a,o,s,l)),u.globalAlpha=r.alpha,u.globalCompositeOperation=`source-over`,this.drawCount+=i,r.matrix.copyToContext(u);for(var f=0;f<i;f++){var p=t[f];p.mask&&p.mask.preRenderCanvas(this,p,r),p.renderCanvas(this,p,r),p.mask&&p.mask.postRenderCanvas(this,p,r)}u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation=`source-over`,u.globalAlpha=1,r.flashEffect.postRenderCanvas(u),r.fadeEffect.postRenderCanvas(u),r.dirty=!1,d&&d.postRenderCanvas(this),u.restore(),r.emit(n.POST_RENDER,r)},postRender:function(){this.gameContext.restore(),this.emit(c.POST_RENDER);var e=this.snapshotState;e.callback&&=(i(this.gameCanvas,e),null)},snapshotCanvas:function(e,t,n,r,a,o,s,c,l){n===void 0&&(n=!1),r===void 0&&(r=0),a===void 0&&(a=0),o===void 0&&(o=e.width),s===void 0&&(s=e.height),this.snapshotArea(r,a,o,s,t,c,l);var u=this.snapshotState;return u.getPixel=n,u.width=Math.min(o,e.width),u.height=Math.min(s,e.height),i(e,u),u.callback=null,this},snapshot:function(e,t,n){return this.snapshotArea(0,0,this.gameCanvas.width,this.gameCanvas.height,e,t,n)},snapshotArea:function(e,t,n,r,i,a,o){var s=this.snapshotState;return s.callback=i,s.type=a,s.encoder=o,s.getPixel=!1,s.x=e,s.y=t,s.width=Math.min(n,this.gameCanvas.width),s.height=Math.min(r,this.gameCanvas.height),this},snapshotPixel:function(e,t,n){return this.snapshotArea(e,t,1,1,n),this.snapshotState.getPixel=!0,this},batchSprite:function(e,t,n,r){var i=n.alpha*e.alpha;if(i!==0){var a=this.currentContext,o=this._tempMatrix1,s=this._tempMatrix2,c=t.canvasData,l=c.x,u=c.y,d=t.cutWidth,f=t.cutHeight,p=t.customPivot,m=t.source.resolution,h=e.displayOriginX,g=e.displayOriginY,_=-h+t.x,v=-g+t.y;if(e.isCropped){var y=e._crop;(y.flipX!==e.flipX||y.flipY!==e.flipY)&&t.updateCropUVs(y,e.flipX,e.flipY),d=y.cw,f=y.ch,l=y.cx,u=y.cy,_=-h+y.x,v=-g+y.y,e.flipX&&(_>=0?_=-(_+d):_<0&&(_=Math.abs(_)-d)),e.flipY&&(v>=0?v=-(v+f):v<0&&(v=Math.abs(v)-f))}var b=1,x=1;e.flipX&&(p||(_+=-t.realWidth+h*2),b=-1),e.flipY&&(p||(v+=-t.realHeight+g*2),x=-1);var S=e.x,C=e.y;if(n.roundPixels&&(S=Math.floor(S),C=Math.floor(C)),s.applyITRS(S,C,e.rotation,e.scaleX*b,e.scaleY*x),o.copyWithScrollFactorFrom(n.matrixCombined,n.scrollX,n.scrollY,e.scrollFactorX,e.scrollFactorY),r&&o.multiply(r),o.multiply(s),n.renderRoundPixels&&(o.e=Math.floor(o.e+.5),o.f=Math.floor(o.f+.5)),a.save(),o.setToContext(a),a.globalCompositeOperation=this.blendModes[e.blendMode],a.globalAlpha=i,a.imageSmoothingEnabled=!t.source.scaleMode,e.mask&&e.mask.preRenderCanvas(this,e,n),d>0&&f>0){var w=d/m,T=f/m;n.roundPixels&&(_=Math.floor(_+.5),v=Math.floor(v+.5),w+=.5,T+=.5),a.drawImage(t.source.image,l,u,d,f,_,v,w,T)}e.mask&&e.mask.postRenderCanvas(this,e,n),a.restore()}},destroy:function(){this.removeAllListeners(),this.game=null,this.gameCanvas=null,this.gameContext=null}})})),Oe=e(((e,t)=>{t.exports={create:function(e,t,n,r,i,a,o,s,c,l){var u=e.gl;return t===void 0&&(t=!0),n===void 0&&(n=u.EQUAL),r===void 0&&(r=0),i===void 0&&(i=255),a===void 0&&(a=u.KEEP),o===void 0&&(o=u.KEEP),s===void 0&&(s=u.KEEP),c===void 0&&(c=0),l===void 0&&(l=255),{enabled:t,func:{func:n,ref:r,mask:i},op:{fail:a,zfail:o,zpass:s},clear:c,writeMask:l}}}})),ke=e(((e,t)=>{var n=ee(),r=x(),i=Oe(),a=new r({initialize:function(e,t){t===void 0&&(t={}),this.renderer=e,this.camera=null,this.setCamera(t.camera||null),this.state=t.copyFrom?null:{bindings:{framebuffer:null},blend:{},colorClearValue:t.clearColor||[0,0,0,0],colorWritemask:t.colorWritemask||[!0,!0,!0,!0],scissor:{box:[0,0,0,0],enable:!0},stencil:t.stencilParameters||i.create(e),viewport:[0,0,0,0]},this.blendMode=-1,t.copyFrom||this.setBlendMode(t.blendMode||0),this.alphaStrategy=t.alphaStrategy||e.config.alphaStrategy,this.autoClear=0,t.autoClear===void 0||t.autoClear===!0?this.setAutoClear(!0,!0,!0):Array.isArray(t.autoClear)&&this.setAutoClear.apply(this,t.autoClear),this.useCanvas=!!t.useCanvas,this.framebuffer=null,this.texture=null,this.enableMipmap=!!t.enableMipmap,this.depthBuffer=!!t.depthBuffer,this.pool=t.pool||null,this.lastUsed=0,this.width=0,this.height=0,this._locks=[],t.copyFrom?this.copy(t.copyFrom):this.resize(t.width||e.width,t.height||e.height)},resize:function(e,t){if(e=Math.round(e),t=Math.round(t),e<=0&&(e=1),t<=0&&(t=1),this.useCanvas)this.framebuffer||=this.renderer.createFramebuffer(null);else if(this.framebuffer)this.framebuffer.resize(e,t);else{var r=this.renderer,i=r.gl,a=n(e,t),o=i.NEAREST;r.config.antialias&&(o=i.LINEAR);var s=o;a&&this.enableMipmap&&r.config.mipmapRegeneration&&r.mipmapFilter&&(s=r.mipmapFilter);var c=i.CLAMP_TO_EDGE;a&&(c=i.REPEAT),this.texture=r.createTexture2D(0,s,o,c,c,i.RGBA,null,e,t),this.framebuffer=r.createFramebuffer(this.texture,r.config.stencil,this.depthBuffer)}this.state.bindings.framebuffer=this.framebuffer,this.width=e,this.height=t,this.state.scissor.box=[0,0,e,t],this.state.viewport=[0,0,e,t]},copy:function(e){var t=e.state,n=t.blend,r=t.scissor,i=t.stencil;this.autoClear=e.autoClear,this.useCanvas=e.useCanvas,this.framebuffer=e.framebuffer,this.texture=e.texture,this.camera=e.camera,this.blendMode=e.blendMode,this.alphaStrategy=e.alphaStrategy,this.width=e.width,this.height=e.height,this.state={bindings:{framebuffer:t.bindings.framebuffer},blend:{color:n.color&&n.color.slice(),enabled:n.enabled,equation:n.equation,func:n.func},colorClearValue:t.colorClearValue.slice(),colorWritemask:t.colorWritemask.slice(),scissor:{box:r.box.slice(),enable:r.enable},stencil:{enabled:i.enabled,func:{func:i.func.func,ref:i.func.ref,mask:i.func.mask},op:{fail:i.op.fail,zfail:i.op.zfail,zpass:i.op.zpass},clear:i.clear,writeMask:i.writeMask},viewport:t.viewport.slice()}},getClone:function(e){var t=new a(this.renderer,{copyFrom:this});return e||t.setAutoClear(!1,!1,!1),t},setAlphaStrategy:function(e){this.alphaStrategy=e},setAutoClear:function(e,t,n){var r=0,i=this.renderer.gl;e&&(r|=i.COLOR_BUFFER_BIT),t&&(r|=i.DEPTH_BUFFER_BIT),n&&(r|=i.STENCIL_BUFFER_BIT),this.autoClear=r},setBlendMode:function(e,t){if(e!==this.blendMode){var n=this.state.blend,r=this.renderer.blendModes[e];n.enabled=r.enabled,n.equation=r.equation,n.func=r.func,n.color=t||void 0,this.blendMode=e}},setCamera:function(e){this.camera=e},setClearColor:function(e,t,n,r){var i=this.state.colorClearValue;(e!==i[0]||t!==i[1]||n!==i[2]||r!==i[3])&&(this.state.colorClearValue=[e,t,n,r])},setColorWritemask:function(e,t,n,r){this.state.colorWritemask=[e,t,n,r]},setScissorBox:function(e,t,n,r){t=this.height-t-r,this.state.scissor.box=[e,t,n,r]},setScissorEnable:function(e){this.state.scissor.enable=e},setStencil:function(e,t,n,r,i,a,o,s,c){e===void 0&&(e=!0),t===void 0&&(t=this.renderer.gl.EQUAL),n===void 0&&(n=0),r===void 0&&(r=255),i===void 0&&(i=this.renderer.gl.KEEP),a===void 0&&(a=this.renderer.gl.KEEP),o===void 0&&(o=this.renderer.gl.KEEP),s===void 0&&(s=0),c===void 0&&(c=0),this.state.stencil={enabled:e,func:{func:t,ref:n,mask:r},op:{fail:i,zfail:a,zpass:o},clear:s,writeMask:c}},use:function(){this.renderer.renderNodes.finishBatch(),this.autoClear&&this.clear()},release:function(){this.pool&&this._locks.length===0&&(this.lastUsed=Date.now(),this.pool.add(this)),this.renderer.renderNodes.finishBatch()},lock:function(e){this._locks.indexOf(e)===-1&&this._locks.push(e)},unlock:function(e,t){var n=this._locks.indexOf(e);n!==-1&&this._locks.splice(n,1),t&&this.release()},isLocked:function(){return this._locks.length>0},beginDraw:function(){this.texture&&this.renderer.glTextureUnits.unbindTexture(this.texture),this.renderer.glWrapper.update(this.state)},clear:function(e){this.beginDraw(),e===void 0&&(e=this.autoClear),this.renderer.renderNodes.finishBatch(),this.renderer.gl.clear(e)},destroy:function(){this.renderer.deleteTexture(this.texture),this.renderer.deleteFramebuffer(this.state.bindings.framebuffer),this.renderer=null,this.camera=null,this.state=null,this.framebuffer=null,this.texture=null}});t.exports=a})),Ae=e(((e,t)=>{var r=h(),i=n(),a=S();t.exports=function(e,t){var n=e,o=a(t,`callback`),s=a(t,`type`,`image/png`),c=a(t,`encoder`,.92),l=Math.abs(Math.round(a(t,`x`,0))),u=Math.abs(Math.round(a(t,`y`,0))),d=a(t,`getPixel`,!1),f=a(t,`isFramebuffer`,!1),p=f?a(t,`bufferWidth`,1):n.drawingBufferWidth,m=f?a(t,`bufferHeight`,1):n.drawingBufferHeight;if(d){var h=new Uint8Array(4),g=m-u-1;n.readPixels(l,g,1,1,n.RGBA,n.UNSIGNED_BYTE,h),o.call(null,new i(h[0],h[1],h[2],h[3]))}else{var _=Math.floor(a(t,`width`,p)),v=Math.floor(a(t,`height`,m)),y=_*v*4,b=new Uint8Array(y);n.readPixels(l,m-u-v,_,v,n.RGBA,n.UNSIGNED_BYTE,b);for(var x=r.createWebGL(this,_,v),S=x.getContext(`2d`,{willReadFrequently:!0}),C=S.getImageData(0,0,_,v),w=C.data,T=0;T<v;T++)for(var E=0;E<_;E++){var D=((v-T-1)*_+E)*4,O=(T*_+E)*4,k=b[D+0],A=b[D+1],j=b[D+2],M=b[D+3];if(t.unpremultiplyAlpha&&M!==0){var N=255/M;k=Math.floor(k*N),A=Math.floor(A*N),j=Math.floor(j*N)}w[O+0]=k,w[O+1]=A,w[O+2]=j,w[O+3]=M}S.putImageData(C,0,0);var P=new Image;P.onerror=function(){o.call(null),r.remove(x)},P.onload=function(){o.call(null,P),r.remove(x)},P.src=x.toDataURL(s,c)}}})),je=e(((e,t)=>{t.exports=new(x())({initialize:function(e,t,n,r){this.renderer=e,this.webGLBuffer=null,this.dataBuffer=t,this.viewF32=null,this.viewU8=new Uint8Array(t),this.viewU16=null,this.viewU32=null,this.bufferType=n,this.bufferUsage=r,this._gpuByteLength=0,this._bindState={bindings:{}},this._unbindState={bindings:{}},n===e.gl.ELEMENT_ARRAY_BUFFER?(this._bindState.bindings.elementArrayBuffer=this,this._unbindState.bindings.elementArrayBuffer=null):(this._bindState.bindings.arrayBuffer=this,this._unbindState.bindings.arrayBuffer=null),this._updateView=null,this.createViews(),this.createResource()},createResource:function(){var e=this.renderer.gl,t=this.bufferType,n=e.createBuffer();this.webGLBuffer=n,this.bind(),e.bufferData(t,this.dataBuffer,this.bufferUsage),this._gpuByteLength=this.dataBuffer.byteLength,this.bind(!0)},bind:function(e,t){var n=this.renderer.gl,r=this.bufferType,i=e?this._unbindState:this._bindState;r===n.ARRAY_BUFFER?this.renderer.glWrapper.updateBindingsArrayBuffer(i,t):r===n.ELEMENT_ARRAY_BUFFER&&this.renderer.glWrapper.updateBindingsElementArrayBuffer(i,t)},update:function(e,t){var n=this.renderer.gl;if(this.bind(),t===void 0&&(t=0),e!==void 0&&t===0&&this.bufferUsage!==n.STATIC_DRAW){var r=this._updateView;r&&r.byteLength===e&&r.buffer===this.dataBuffer||(r=this.viewU8.subarray(0,e),this._updateView=r),n.bufferData(this.bufferType,r,this.bufferUsage),this._gpuByteLength=e}else this._gpuByteLength===this.dataBuffer.byteLength?e===void 0?n.bufferSubData(this.bufferType,t,this.dataBuffer):n.bufferSubData(this.bufferType,t,this.viewU8.subarray(t,t+e)):(n.bufferData(this.bufferType,this.dataBuffer,this.bufferUsage),this._gpuByteLength=this.dataBuffer.byteLength)},resize:function(e){var t=this.renderer.gl;this.dataBuffer=new ArrayBuffer(e),this.createViews(),this.bind(),t.bufferData(this.bufferType,this.dataBuffer,this.bufferUsage),this._gpuByteLength=e},createViews:function(){var e=this.dataBuffer;this.viewF32=null,e.byteLength%Float32Array.BYTES_PER_ELEMENT===0&&(this.viewF32=new Float32Array(e)),this.viewU8=new Uint8Array(e),this.viewU16=null,e.byteLength%Uint16Array.BYTES_PER_ELEMENT===0&&(this.viewU16=new Uint16Array(e)),this.viewU32=null,e.byteLength%Uint32Array.BYTES_PER_ELEMENT===0&&(this.viewU32=new Uint32Array(e))},destroy:function(){this.renderer.gl.deleteBuffer(this.webGLBuffer),this.webGLBuffer=null,this.dataBuffer=null,this.viewF32=null,this.viewU8=null,this.viewU16=null,this.viewU32=null,this._updateView=null,this._bindState=null,this._unbindState=null,this.renderer=null}})})),Me=e(((e,t)=>{var n=_(),r=w(),i=Oe();t.exports={getDefault:function(e){return{bindings:{activeTexture:0,arrayBuffer:null,elementArrayBuffer:null,framebuffer:null,program:null,renderbuffer:null},blend:r(e.blendModes[n.BlendModes.NORMAL]),colorClearValue:[0,0,0,1],colorWritemask:[!0,!0,!0,!0],cullFace:!1,depthTest:!1,scissor:{enable:!0,box:[0,0,0,0]},stencil:i.create(e),texturing:{flipY:!1,premultiplyAlpha:!1},vao:null,viewport:[0,0,0,0]}}}})),Ne=e(((e,t)=>{var n=x(),r=Me();t.exports=new n({initialize:function(e){this.renderer=e,this.state=r.getDefault(e)},update:function(e,t,n){if(e===void 0){if(!t)return;e=this.state}t===void 0&&(t=!1),n===void 0&&(n=!1),e.vao!==void 0&&!n&&this.updateVAO(e,t),e.bindings!==void 0&&this.updateBindings(e,t),e.blend!==void 0&&this.updateBlend(e,t),e.colorClearValue!==void 0&&this.updateColorClearValue(e,t),e.colorWritemask!==void 0&&this.updateColorWritemask(e,t),e.cullFace!==void 0&&this.updateCullFace(e,t),e.depthTest!==void 0&&this.updateDepthTest(e,t),e.scissor!==void 0&&this.updateScissor(e,t),e.stencil!==void 0&&this.updateStencil(e,t),e.texturing!==void 0&&this.updateTexturing(e,t),e.viewport!==void 0&&this.updateViewport(e,t),e.vao!==void 0&&n&&this.updateVAO(e,t)},updateBindings:function(e,t){var n=e.bindings;n.activeTexture!==void 0&&this.updateBindingsActiveTexture(e,t),n.arrayBuffer!==void 0&&this.updateBindingsArrayBuffer(e,t),n.elementArrayBuffer!==void 0&&this.updateBindingsElementArrayBuffer(e,t),n.framebuffer!==void 0&&this.updateBindingsFramebuffer(e,t),n.program!==void 0&&this.updateBindingsProgram(e,t),n.renderbuffer!==void 0&&this.updateBindingsRenderbuffer(e,t)},updateBindingsActiveTexture:function(e,t){var n=e.bindings.activeTexture,r=n!==this.state.bindings.activeTexture;if(r&&(this.state.bindings.activeTexture=n),r||t){var i=this.renderer.gl;i.activeTexture(i.TEXTURE0+n)}},updateBindingsArrayBuffer:function(e,t){var n=e.bindings.arrayBuffer,r=this.renderer.gl;if(n!==null&&n.bufferType!==r.ARRAY_BUFFER)throw Error(`Invalid buffer type for ARRAY_BUFFER`);var i=n!==this.state.bindings.arrayBuffer;if(i&&(this.state.bindings.arrayBuffer=n),i||t){var a=n?n.webGLBuffer:null;r.bindBuffer(r.ARRAY_BUFFER,a)}},updateBindingsElementArrayBuffer:function(e,t){var n=e.bindings.elementArrayBuffer,r=this.renderer.gl;if(n!==null&&n.bufferType!==r.ELEMENT_ARRAY_BUFFER)throw Error(`Invalid buffer type for ELEMENT_ARRAY_BUFFER`);var i=n!==this.state.bindings.elementArrayBuffer;if(i&&(this.state.bindings.elementArrayBuffer=n),i||t){var a=n?n.webGLBuffer:null;r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,a)}},updateBindingsFramebuffer:function(e,t){var n=e.bindings.framebuffer,r=n!==this.state.bindings.framebuffer;if(r&&(this.state.bindings.framebuffer=n),r||t){var i=this.renderer.gl,a=n?n.webGLFramebuffer:null;i.bindFramebuffer(i.FRAMEBUFFER,a)}},updateBindingsProgram:function(e,t){var n=e.bindings.program,r=n!==this.state.bindings.program;if(r&&(this.state.bindings.program=n),r||t){var i=n?n.webGLProgram:null;this.renderer.gl.useProgram(i)}},updateBindingsRenderbuffer:function(e,t){var n=e.bindings.renderbuffer,r=n!==this.state.bindings.renderbuffer;if(r&&(this.state.bindings.renderbuffer=n),r||t){var i=this.renderer.gl,a=n||null;i.bindRenderbuffer(i.RENDERBUFFER,a)}},updateBlend:function(e,t){var n=e.blend;n.enabled!==void 0&&this.updateBlendEnabled(e,t),n.color!==void 0&&this.updateBlendColor(e,t),n.equation!==void 0&&this.updateBlendEquation(e,t),n.func!==void 0&&this.updateBlendFunc(e,t)},updateBlendColor:function(e,t){var n=e.blend.color,r=n[0],i=n[1],a=n[2],o=n[3],s=r!==this.state.blend.color[0]||i!==this.state.blend.color[1]||a!==this.state.blend.color[2]||o!==this.state.blend.color[3];s&&(this.state.blend.color=[r,i,a,o]),(s||t)&&this.renderer.gl.blendColor(r,i,a,o)},updateBlendEnabled:function(e,t){var n=e.blend.enabled,r=n!==this.state.blend.enabled;if(r&&(this.state.blend.enabled=n),r||t){var i=this.renderer.gl;n?i.enable(i.BLEND):i.disable(i.BLEND)}},updateBlendEquation:function(e,t){var n=e.blend.equation,r=n[0]!==this.state.blend.equation[0]||n[1]!==this.state.blend.equation[1];r&&(this.state.blend.equation=[n[0],n[1]]),(r||t)&&this.renderer.gl.blendEquationSeparate(n[0],n[1])},updateBlendFunc:function(e,t){var n=e.blend.func,r=n[0]!==this.state.blend.func[0]||n[1]!==this.state.blend.func[1]||n[2]!==this.state.blend.func[2]||n[3]!==this.state.blend.func[3];r&&(this.state.blend.func=[n[0],n[1],n[2],n[3]]),(r||t)&&this.renderer.gl.blendFuncSeparate(n[0],n[1],n[2],n[3])},updateColorClearValue:function(e,t){var n=e.colorClearValue,r=n[0],i=n[1],a=n[2],o=n[3],s=r!==this.state.colorClearValue[0]||i!==this.state.colorClearValue[1]||a!==this.state.colorClearValue[2]||o!==this.state.colorClearValue[3];s&&(this.state.colorClearValue=[r,i,a,o]),(s||t)&&this.renderer.gl.clearColor(r,i,a,o)},updateColorWritemask:function(e,t){var n=e.colorWritemask,r=n[0],i=n[1],a=n[2],o=n[3],s=r!==this.state.colorWritemask[0]||i!==this.state.colorWritemask[1]||a!==this.state.colorWritemask[2]||o!==this.state.colorWritemask[3];s&&(this.state.colorWritemask=[r,i,a,o]),(s||t)&&this.renderer.gl.colorMask(r,i,a,o)},updateCullFace:function(e,t){var n=!!e.cullFace,r=n!==this.state.cullFace;if(r&&(this.state.cullFace=n),r||t){var i=this.renderer.gl;n?i.enable(i.CULL_FACE):i.disable(i.CULL_FACE)}},updateDepthTest:function(e,t){var n=!!e.depthTest,r=n!==this.state.depthTest;if(r&&(this.state.depthTest=n),r||t){var i=this.renderer.gl;n?i.enable(i.DEPTH_TEST):i.disable(i.DEPTH_TEST)}},updateScissor:function(e,t){var n=e.scissor;n.enable!==void 0&&this.updateScissorEnabled(e,t),n.box!==void 0&&this.updateScissorBox(e,t)},updateScissorEnabled:function(e,t){var n=e.scissor.enable,r=n!==this.state.scissor.enable;if(r&&(this.state.scissor.enable=n),r||t){var i=this.renderer.gl;n?i.enable(i.SCISSOR_TEST):i.disable(i.SCISSOR_TEST)}},updateScissorBox:function(e,t){var n=e.scissor.box,r=n[0],i=n[1],a=n[2],o=n[3],s=r!==this.state.scissor.box[0]||i!==this.state.scissor.box[1]||a!==this.state.scissor.box[2]||o!==this.state.scissor.box[3];s&&(this.state.scissor.box=[r,i,a,o]),(s||t)&&this.renderer.gl.scissor(r,i,a,o)},updateStencil:function(e,t){var n=e.stencil;n.clear!==void 0&&this.updateStencilClear(e,t),n.enabled!==void 0&&this.updateStencilEnabled(e,t),n.func!==void 0&&this.updateStencilFunc(e,t),n.op!==void 0&&this.updateStencilOp(e,t),n.writeMask!==void 0&&this.updateStencilWriteMask(e,t)},updateStencilClear:function(e,t){var n=e.stencil.clear,r=n!==this.state.stencil.clear;r&&(this.state.stencil.clear=n),(r||t)&&this.renderer.gl.clearStencil(n)},updateStencilEnabled:function(e,t){var n=e.stencil.enabled,r=n!==this.state.stencil.enabled;if(r&&(this.state.stencil.enabled=n),r||t){var i=this.renderer.gl;n?i.enable(i.STENCIL_TEST):i.disable(i.STENCIL_TEST)}},updateStencilFunc:function(e,t){var n=e.stencil.func,r=n.func!==this.state.stencil.func.func||n.ref!==this.state.stencil.func.ref||n.mask!==this.state.stencil.func.mask;r&&(this.state.stencil.func={func:n.func,ref:n.ref,mask:n.mask}),(r||t)&&this.renderer.gl.stencilFunc(n.func,n.ref,n.mask)},updateStencilOp:function(e,t){var n=e.stencil.op,r=n.fail!==this.state.stencil.op.fail||n.zfail!==this.state.stencil.op.zfail||n.zpass!==this.state.stencil.op.zpass;r&&(this.state.stencil.op={fail:n.fail,zfail:n.zfail,zpass:n.zpass}),(r||t)&&this.renderer.gl.stencilOp(n.fail,n.zfail,n.zpass)},updateStencilWriteMask:function(e,t){var n=e.stencil.writeMask,r=n!==this.state.stencil.writeMask;r&&(this.state.stencil.writeMask=n),(r||t)&&this.renderer.gl.stencilMask(n)},updateTexturing:function(e,t){var n=e.texturing;n.flipY!==void 0&&this.updateTexturingFlipY(e,t),n.premultiplyAlpha!==void 0&&this.updateTexturingPremultiplyAlpha(e,t)},updateTexturingFlipY:function(e,t){var n=e.texturing.flipY,r=n!==this.state.texturing.flipY;if(r&&(this.state.texturing.flipY=n),r||t){var i=this.renderer.gl;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,n)}},updateTexturingPremultiplyAlpha:function(e,t){var n=e.texturing.premultiplyAlpha,r=n!==this.state.texturing.premultiplyAlpha;if(r&&(this.state.texturing.premultiplyAlpha=n),r||t){var i=this.renderer.gl;i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n)}},updateVAO:function(e,t){var n=e.vao,r=n!==this.state.vao;if(r&&(this.state.vao=n),r||t){var i=this.renderer.gl;n?i.bindVertexArray(n.vertexArrayObject):i.bindVertexArray(null)}},updateViewport:function(e,t){var n=e.viewport,r=n[0],i=n[1],a=n[2],o=n[3],s=r!==this.state.viewport[0]||i!==this.state.viewport[1]||a!==this.state.viewport[2]||o!==this.state.viewport[3];s&&(this.state.viewport=[r,i,a,o]),(s||t)&&this.renderer.gl.viewport(r,i,a,o)}})})),Pe=e(((e,t)=>{var n=q(),r=x();function i(e,t){return e!==t&&(!Number.isNaN(e)&&e!==void 0||!Number.isNaN(t)&&t!==void 0)}t.exports=new r({initialize:function(e,t,r){this.renderer=e,this.webGLProgram=null,this.compiling=!1,this._compileStartTime=0,this.compileTimeMs=0,this.glState={bindings:{program:this}},this.vertexSource=t,this.fragmentSource=r,this._vertexShader=null,this._fragmentShader=null,this.glAttributes=[],this.glAttributeNames=new n,this.glAttributeBuffer=null,this.glUniforms=new n,this.uniformRequests=new n,this.createResource()},createResource:function(){var e=this.renderer,t=e.gl;if(this.glAttributeBuffer=null,!t.isContextLost()){this.compiling=!0,this._compileStartTime=performance.now(),e.glWrapper.state.bindings.program===this&&e.glWrapper.updateBindingsProgram({bindings:{program:null}});var n=t.createProgram();this.webGLProgram=n;var r=t.createShader(t.VERTEX_SHADER),i=t.createShader(t.FRAGMENT_SHADER);this._vertexShader=r,this._fragmentShader=i,t.shaderSource(r,this.vertexSource),t.shaderSource(i,this.fragmentSource),t.compileShader(r),t.compileShader(i),t.attachShader(n,r),t.attachShader(n,i),t.linkProgram(n),e.game.config.skipUnreadyShaders||this._completeProgram()}},checkParallelCompile:function(){var e=this.renderer,t=e.gl,n=e.parallelShaderCompileExtension;n&&t.getProgramParameter(this.webGLProgram,n.COMPLETION_STATUS_KHR)&&this._completeProgram()},_completeProgram:function(){var e=this.webGLProgram,t=this.renderer.gl,n=this._vertexShader,r=this._fragmentShader,i=`Shader failed:
`;if(!t.getProgramParameter(e,t.LINK_STATUS))throw t.getShaderParameter(n,t.COMPILE_STATUS)?t.getShaderParameter(r,t.COMPILE_STATUS)?(console.log(this.vertexSource,this.fragmentSource),Error(`Link Shader failed:`+t.getProgramInfoLog(e))):(console.log(this.fragmentSource),Error(`Fragment `+i+t.getShaderInfoLog(r))):(console.log(this.vertexSource),Error(`Vertex `+i+t.getShaderInfoLog(n)));this._setupAttributesAndUniforms(),this.compileTimeMs=performance.now()-this._compileStartTime,this.compiling=!1},_setupAttributesAndUniforms:function(){var e=this.webGLProgram,t=this.renderer,n=t.gl,r=this;this.glAttributeNames.clear(),this.glAttributes.length=0;for(var i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES),a=0;a<i;a++){var o=n.getActiveAttrib(e,a),s=n.getAttribLocation(e,o.name);this.glAttributeNames.set(o.name,a),this.glAttributes[a]={location:s,name:o.name,size:o.size,type:o.type}}this.glUniforms.each(function(e,t){r.uniformRequests.has(e)||r.uniformRequests.set(e,t.value)}),this.glUniforms.clear();var c=n.getProgramParameter(e,n.ACTIVE_UNIFORMS);for(a=0;a<c;a++){var l=n.getActiveUniform(e,a),u=t.shaderSetters.constants[l.type],d=0,f=l.size*u.size;f>1&&(d=u.baseType===n.FLOAT?new Float32Array(f):new Int32Array(f)),this.glUniforms.set(l.name,{location:n.getUniformLocation(e,l.name),size:l.size,type:l.type,value:d})}},setUniform:function(e,t){this.uniformRequests.set(e,t)},bind:function(){this.renderer.glWrapper.updateBindingsProgram(this.glState);var e=this.uniformRequests;if(e.size>0){var t=e.entries;for(var n in t)this._processUniformRequest(n,t[n]);e.entries={},e.size=0}},_processUniformRequest:function(e,t){var n=this.renderer,r=n.gl,a=this.glUniforms.get(e);if(a){var o=a.value;if(o.length){for(var s=!1,c=0;c<o.length;c++){var l=o[c];o[c]=t[c],i(l,o[c])&&(s=!0)}if(!s)return}else{if(!i(o,t))return;o=t,a.value=t}var u=a.location,d=a.type,f=a.size,p=n.shaderSetters.constants[d];if(p.isMatrix)p.set.call(r,u,!1,o);else if(f>1)p.setV.call(r,u,o);else switch(p.size){case 1:p.set.call(r,u,t);break;case 2:p.set.call(r,u,t[0],t[1]);break;case 3:p.set.call(r,u,t[0],t[1],t[2]);break;case 4:p.set.call(r,u,t[0],t[1],t[2],t[3])}}},destroy:function(){if(this.webGLProgram){var e=this.renderer.gl;if(!e.isContextLost()){this._vertexShader&&e.deleteShader(this._vertexShader),this._fragmentShader&&e.deleteShader(this._fragmentShader),e.deleteProgram(this.webGLProgram);for(var t=0;t<this.glAttributes.length;t++)e.disableVertexAttribArray(this.glAttributes[t].location);this.glAttributes.length=0,this.glUniforms.clear()}this.glAttributeBuffer=null,this.glAttributeNames.clear(),this.uniformRequests.clear(),this._vertexShader=null,this._fragmentShader=null,this.webGLProgram=null,this.renderer=null}}})})),Fe=e(((e,t)=>{t.exports=new(x())({initialize:function(e){var t=e.gl;this.constants={5124:{constant:t.INT,baseType:t.INT,size:1,bytes:4,set:t.uniform1i,setV:t.uniform1iv,isMatrix:!1},35667:{constant:t.INT_VEC2,baseType:t.INT,size:2,bytes:4,set:t.uniform2i,setV:t.uniform2iv,isMatrix:!1},35668:{constant:t.INT_VEC3,baseType:t.INT,size:3,bytes:4,set:t.uniform3i,setV:t.uniform3iv,isMatrix:!1},35669:{constant:t.INT_VEC4,baseType:t.INT,size:4,bytes:4,set:t.uniform4i,setV:t.uniform4iv,isMatrix:!1},5126:{constant:t.FLOAT,baseType:t.FLOAT,size:1,bytes:4,set:t.uniform1f,setV:t.uniform1fv,isMatrix:!1},35664:{constant:t.FLOAT_VEC2,baseType:t.FLOAT,size:2,bytes:4,set:t.uniform2f,setV:t.uniform2fv,isMatrix:!1},35665:{constant:t.FLOAT_VEC3,baseType:t.FLOAT,size:3,bytes:4,set:t.uniform3f,setV:t.uniform3fv,isMatrix:!1},35666:{constant:t.FLOAT_VEC4,baseType:t.FLOAT,size:4,bytes:4,set:t.uniform4f,setV:t.uniform4fv,isMatrix:!1},5125:{constant:t.UNSIGNED_INT,baseType:t.UNSIGNED_INT,size:1,bytes:4,set:t.uniform1i,setV:t.uniform1iv,isMatrix:!1},5120:{constant:t.BYTE,baseType:t.BYTE,size:1,bytes:1,set:t.uniform1i,setV:t.uniform1iv,isMatrix:!1},5121:{constant:t.UNSIGNED_BYTE,baseType:t.UNSIGNED_BYTE,size:1,bytes:1,set:t.uniform1i,setV:t.uniform1iv,isMatrix:!1},5122:{constant:t.SHORT,baseType:t.SHORT,size:1,bytes:2,set:t.uniform1i,setV:t.uniform1iv,isMatrix:!1},5123:{constant:t.UNSIGNED_SHORT,baseType:t.UNSIGNED_SHORT,size:1,bytes:2,set:t.uniform1i,setV:t.uniform1iv,isMatrix:!1},35670:{constant:t.BOOL,baseType:t.BOOL,size:1,bytes:4,set:t.uniform1i,setV:t.uniform1iv,isMatrix:!1},35671:{constant:t.BOOL_VEC2,baseType:t.BOOL,size:2,bytes:4,set:t.uniform2i,setV:t.uniform2iv,isMatrix:!1},35672:{constant:t.BOOL_VEC3,baseType:t.BOOL,size:3,bytes:4,set:t.uniform3i,setV:t.uniform3iv,isMatrix:!1},35673:{constant:t.BOOL_VEC4,baseType:t.BOOL,size:4,bytes:4,set:t.uniform4i,setV:t.uniform4iv,isMatrix:!1},35674:{constant:t.FLOAT_MAT2,baseType:t.FLOAT,size:4,bytes:4,set:t.uniformMatrix2fv,setV:t.uniformMatrix2fv,isMatrix:!0},35675:{constant:t.FLOAT_MAT3,baseType:t.FLOAT,size:9,bytes:4,set:t.uniformMatrix3fv,setV:t.uniformMatrix3fv,isMatrix:!0},35676:{constant:t.FLOAT_MAT4,baseType:t.FLOAT,size:16,bytes:4,set:t.uniformMatrix4fv,setV:t.uniformMatrix4fv,isMatrix:!0},35678:{constant:t.SAMPLER_2D,baseType:t.INT,size:1,bytes:4,set:t.uniform1i,setV:t.uniform1iv,isMatrix:!1},35680:{constant:t.SAMPLER_CUBE,baseType:t.INT,size:1,bytes:4,set:t.uniform1i,setV:t.uniform1iv,isMatrix:!1}}}})})),Ie=e(((e,t)=>{t.exports=new(x())({initialize:function(e){this.renderer=e,this.units=[],this.unitIndices=[],this._activeTextureState={bindings:{activeTexture:0}},this.init()},init:function(){var e=this.renderer.gl;this.units.length=0,this.unitIndices.length=0;for(var t=e.createTexture(),n=this.renderer.maxTextures-1;n>=0;n--){this.units[n]=void 0;var r=this._activeTextureState;r.bindings.activeTexture=n,this.renderer.glWrapper.updateBindingsActiveTexture(r),e.bindTexture(e.TEXTURE_2D,t),this.unitIndices[n]=n}e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,255,255]))},bind:function(e,t,n,r){var i=this.units[t]!==e;if(n||r!==!1||i){var a=this._activeTextureState;a.bindings.activeTexture=t,this.renderer.glWrapper.updateBindingsActiveTexture(a,n)}if(i||n){this.units[t]=e;var o=e?e.webGLTexture:null,s=this.renderer.gl;s.bindTexture(s.TEXTURE_2D,o),e&&e.needsMipmapRegeneration&&e.generateMipmap()}},bindUnits:function(e,t){for(var n=Math.min(e.length,this.renderer.maxTextures)-1;n>=0;n--)e[n]!==void 0&&this.bind(e[n],n,t,!1)},unbindTexture:function(e){for(var t=this.units.length-1;t>=0;t--)this.units[t]===e&&this.bind(null,t,!0,!1)},unbindAllUnits:function(){for(var e=this.units.length-1;e>=0;e--)this.bind(null,e,!0,!1)}})})),Le=e(((e,t)=>{var n=x(),r={36054:`Incomplete Attachment`,36055:`Missing Attachment`,36057:`Incomplete Dimensions`,36061:`Framebuffer Unsupported`};t.exports=new n({initialize:function(e,t,n,r){var i=e.gl;if(this.webGLFramebuffer=null,this.renderer=e,this.useCanvas=!t||t.length===0,this.width=0,this.height=0,this.attachments=[],!this.useCanvas){for(var a=0;a<t.length;a++)if(this.attachments.push({texture:t[a],attachmentPoint:i.COLOR_ATTACHMENT0+a}),a===0)this.width=t[a].width,this.height=t[a].height;else if(t[a].width!==this.width||t[a].height!==this.height)throw Error(`Color attachments must have the same dimensions`);r&&n?this.attachments.push({attachmentPoint:i.DEPTH_STENCIL_ATTACHMENT,internalFormat:i.DEPTH_STENCIL}):r?this.attachments.push({attachmentPoint:i.DEPTH_ATTACHMENT,internalFormat:i.DEPTH_COMPONENT16}):n&&this.attachments.push({attachmentPoint:i.STENCIL_ATTACHMENT,internalFormat:i.STENCIL_INDEX8})}this.renderTexture=null,this.attachments[0]&&(this.renderTexture=this.attachments[0].texture),this.createResource()},createResource:function(){if(!this.useCanvas){var e=this.renderer,t=e.glWrapper,n=e.gl;if(this.webGLFramebuffer){n.deleteFramebuffer(this.webGLFramebuffer);for(var i=0;i<this.attachments.length;i++){var a=this.attachments[i];a.texture||n.deleteRenderbuffer(a.renderbuffer)}}var o=n.createFramebuffer();for(this.webGLFramebuffer=o,t.updateBindingsFramebuffer({bindings:{framebuffer:this}},!0),i=0;i<this.attachments.length;i++){a=this.attachments[i];var s=a.attachmentPoint,c=a.texture;if(c)c.isRenderTexture=!0,n.framebufferTexture2D(n.FRAMEBUFFER,s,n.TEXTURE_2D,c.webGLTexture,0);else{var l=n.checkFramebufferStatus(n.FRAMEBUFFER);if(l!==n.FRAMEBUFFER_COMPLETE)throw Error(`Framebuffer status: `+(r[l]||l));var u=n.createRenderbuffer();t.updateBindingsRenderbuffer({bindings:{renderbuffer:u}}),n.renderbufferStorage(n.RENDERBUFFER,a.internalFormat,this.width,this.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,s,n.RENDERBUFFER,u),a.renderbuffer=u}}}},resize:function(e,t){this.useCanvas||(this.width=e,this.height=t,this.renderTexture.resize(e,t),this.createResource())},destroy:function(){if(this.renderer!==null){for(var e=this.renderer,t=e.gl,n=0;n<this.attachments.length;n++){var r=this.attachments[n];r.texture?(e.glWrapper.updateBindingsFramebuffer({bindings:{framebuffer:this}}),t.framebufferTexture2D(t.FRAMEBUFFER,r.attachmentPoint,t.TEXTURE_2D,null,0),e.deleteTexture(r.texture)):t.deleteRenderbuffer(r.renderbuffer)}t.deleteFramebuffer(this.webGLFramebuffer),e.glWrapper.updateBindingsFramebuffer({bindings:{framebuffer:null,renderbuffer:null}}),this.attachments.length=0,this.renderTexture=null,this.webGLFramebuffer=null,this.renderer=null}}})})),Re=e(((e,t)=>{t.exports=new(x())({initialize:function(e,t,n,r){this.renderer=e,this.program=t,this.vertexArrayObject=null,this.indexBuffer=n,this.attributeBufferLayouts=r,this.glState={vao:this},this.createResource()},createResource:function(){var e=this.renderer.gl;this.vertexArrayObject=e.createVertexArray(),this.bind(),this.indexBuffer&&this.indexBuffer.bind(!1,!0);for(var t=this.program,n=t.glAttributes,r=t.glAttributeNames,i=0;i<this.attributeBufferLayouts.length;i++){var a=this.attributeBufferLayouts[i];a.buffer.bind(!1,!0);for(var o=a.layout.stride,s=a.layout.instanceDivisor,c=0;c<a.layout.layout.length;c++){var l=a.layout.layout[c],u=r.get(l.name);if(u!==void 0){l.location=n[u].location;for(var d=l.location,f=l.bytes||4,p=l.columns||1,m=l.normalized,h=l.offset,g=l.size,_=l.type,v=0;v<p;v++)e.enableVertexAttribArray(d+v),e.vertexAttribPointer(d+v,g,_,m,o,h+f*v*g),isNaN(s)||e.vertexAttribDivisor(d+v,s)}}}this.renderer.glWrapper.updateVAO({vao:null}),this.renderer.glWrapper.updateBindings({bindings:{arrayBuffer:null,elementArrayBuffer:null}})},bind:function(){this.renderer.glWrapper.updateVAO(this.glState)},destroy:function(){var e=this.renderer.gl;this.vertexArrayObject&&=(e.deleteVertexArray(this.vertexArrayObject),null),this.indexBuffer=null,this.attributeBufferLayouts=null,this.glState=null,this.renderer=null}})})),ze=e(((e,t)=>{t.exports={createCombined:function(e,t,n,r,i,a){var o=e.gl;return t===void 0&&(t=!0),n===void 0&&(n=[0,0,0,0]),r===void 0&&(r=o.FUNC_ADD),i===void 0&&(i=o.ONE),a===void 0&&(a=o.ONE_MINUS_SRC_ALPHA),{enabled:t,color:n,equation:[r,r],func:[i,a,i,a]}},createSeparate:function(e,t,n,r,i,a,o,s,c){var l=e.gl;return t===void 0&&(t=!0),n===void 0&&(n=[0,0,0,0]),r===void 0&&(r=l.FUNC_ADD),i===void 0&&(i=l.FUNC_ADD),a===void 0&&(a=l.ONE),o===void 0&&(o=l.ONE_MINUS_SRC_ALPHA),s===void 0&&(s=l.ONE),c===void 0&&(c=l.ONE_MINUS_SRC_ALPHA),{enabled:t,color:n,equation:[r,i],func:[a,o,s,c]}}}})),Q=e(((e,t)=>{t.exports=new(x())({initialize:function(e,t){this.name=e,this.manager=t,this._run=null},run:function(){},onRunBegin:function(e){},onRunEnd:function(e){},setDebug:function(e){e?(this._run=this.run,this.run=function(){var e=this.manager;e.pushDebug(this.name);var t=this._run.apply(this,arguments);return e.popDebug(),t}):(this.run=this._run,this._run=null)}})})),Be=e(((e,t)=>{var n=x(),r=Q();t.exports=new n({Extends:r,initialize:function(e,t){r.call(this,e,t)},run:function(e,t,n,r){}})})),Ve=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
attribute vec2 inPosition;
attribute vec2 inTexCoord;
varying vec2 outFragCoord;
varying vec2 outTexCoord;
void main ()
{
    outFragCoord = inPosition.xy * 0.5 + 0.5;
    outTexCoord = inTexCoord;
    gl_Position = vec4(inPosition, 0, 1);
}`})),He=e(((e,t)=>{t.exports=`vec4 boundedSampler(sampler2D sampler, vec2 uv)
{
    if (clamp(uv, 0.0, 1.0) != uv)
    {
        return vec4(0.0, 0.0, 0.0, 0.0);
    }
    return texture2D(sampler, uv);
}`})),Ue=e(((e,t)=>{var n=He();t.exports=function(e){return{name:`BoundedSampler`,additions:{fragmentHeader:n},disable:!!e}}})),We=e(((e,t)=>{var n=x(),r=w();t.exports=new n({initialize:function(e,t,n){this.renderer=e,this.indexBuffer=n,this.attributeBufferLayouts=t,this.currentProgramKey=null,this.currentConfig={base:{vertexShader:``,fragmentShader:``},additions:[],features:[]},this.programs={},this.uniforms={},this._lastSuite={suite:null,key:``,baseName:``,vertexShader:``,fragmentShader:``,additions:[],names:[],disabled:[],features:[]}},getCurrentProgramSuite:function(){var e=this.currentConfig,t=this.renderer,n=t.shaderProgramFactory,i=e.additions,a=e.features,o,s=this._lastSuite,c=s.suite;if(c&&s.baseName===e.base.name&&s.vertexShader===e.base.vertexShader&&s.fragmentShader===e.base.fragmentShader&&s.additions.length===i.length&&s.features.length===a.length&&this.programs[s.key]===c){var l=!0,u=s.additions,d=s.names,f=s.disabled,p=s.features;for(o=0;o<i.length;o++){var m=i[o];if(u[o]!==m||d[o]!==m.name||f[o]!==!!m.disable){l=!1;break}}for(o=0;l&&o<a.length;o++)p[o]!==a[o]&&(l=!1);if(l)return c}var h=n.getKey(e.base,i,a);if(!this.programs[h]){var g=n.getShaderProgram(e.base,e.additions,e.features);g.compiling&&g.checkParallelCompile(),g.compiling||(this.programs[h]={program:g,vao:t.createVAO(g,this.indexBuffer,this.attributeBufferLayouts),config:r(e)})}var _=this.programs[h]||null;if(s.suite=_,_){for(s.key=h,s.baseName=e.base.name,s.vertexShader=e.base.vertexShader,s.fragmentShader=e.base.fragmentShader,s.additions.length=i.length,s.names.length=i.length,s.disabled.length=i.length,s.features.length=a.length,o=0;o<i.length;o++)s.additions[o]=i[o],s.names[o]=i[o].name,s.disabled[o]=!!i[o].disable;for(o=0;o<a.length;o++)s.features[o]=a[o]}return _},resetCurrentConfig:function(){this.currentConfig.base.vertexShader=``,this.currentConfig.base.fragmentShader=``,this.currentConfig.additions.length=0,this.currentConfig.features.length=0},setUniform:function(e,t){this.uniforms[e]=t},removeUniform:function(e){delete this.uniforms[e]},clearUniforms:function(){this.uniforms={}},applyUniforms:function(e){var t=this.uniforms;for(var n in t)e.setUniform(n,t[n])},setBaseShader:function(e,t,n){var r=this.currentConfig.base;r.name=e,r.vertexShader=t,r.fragmentShader=n},addAddition:function(e,t){t===void 0?this.currentConfig.additions.push(e):this.currentConfig.additions.splice(t,0,e)},getAddition:function(e){for(var t=this.currentConfig.additions,n=0;n<t.length;n++){var r=t[n];if(r.name===e)return r}return null},getAdditionsByTag:function(e){for(var t=this.currentConfig.additions,n=[],r=0;r<t.length;r++){var i=t[r];i.tags&&i.tags.indexOf(e)!==-1&&n.push(i)}return n},getAdditionIndex:function(e){for(var t=this.currentConfig.additions,n=0;n<t.length;n++)if(t[n].name===e)return n;return-1},removeAddition:function(e){this.currentConfig.additions=this.currentConfig.additions.filter(function(t){return t.name!==e})},replaceAddition:function(e,t){var n=this.getAdditionIndex(e);n!==-1&&(this.currentConfig.additions[n]=t)},addFeature:function(e){this.currentConfig.features.indexOf(e)===-1&&this.currentConfig.features.push(e)},removeFeature:function(e){this.currentConfig.features=this.currentConfig.features.filter(function(t){return t!==e})},clearFeatures:function(){this.currentConfig.features.length=0}})})),Ge=e(((e,t)=>{t.exports=new(x())({initialize:function(e,t,n){this.renderer=e,this.layout=t,this.completeLayout(t);var r=t.stride*t.count;if(n&&n.byteLength<r)throw Error(`Buffer too small for layout`);this.buffer=n||e.createVertexBuffer(new ArrayBuffer(r),t.usage)},completeLayout:function(e){var t=this.renderer.gl,n=e.layout,r=this.renderer.shaderSetters.constants;typeof e.usage==`string`&&(e.usage=t[e.usage]);for(var i=0,a=0;a<n.length;a++){var o=n[a],s=o.size,c=o.columns||1;o.offset=i,typeof o.type==`string`&&(o.type=t[o.type]);var l=r[o.type],u=l.size,d=l.bytes;o.bytes=d,i+=s*c*d*u}e.stride=i}})})),$=e(((e,t)=>{var n=x(),r=Ve(),i=Ue(),a=We(),o=Ge(),s=Be(),c=new n({Extends:s,initialize:function(e,t,n,c,l){if(!c){var u=t.renderer.game.cache.shader.get(n);if(!(u&&u.glsl))throw Error(`BaseFilterShader: No fragment shader source provided and no shader found with key `+n);c=u.glsl}s.call(this,e,t);var d=t.renderer,f=d.gl,p={name:e,shaderName:e,vertexSource:r,fragmentSource:c,shaderAdditions:l||[],vertexBufferLayout:{usage:`DYNAMIC_DRAW`,count:4,layout:[{name:`inPosition`,size:2,type:f.FLOAT,normalized:!1},{name:`inTexCoord`,size:2,type:f.FLOAT,normalized:!1}]}};p.shaderAdditions.push(i()),this.indexBuffer=d.genericQuadIndexBuffer,this.vertexBufferLayout=new o(d,p.vertexBufferLayout,null),this.programManager=new a(d,[this.vertexBufferLayout],this.indexBuffer),this.programManager.setBaseShader(p.shaderName,p.vertexSource,p.fragmentSource);for(var m=0;m<p.shaderAdditions.length;m++){var h=p.shaderAdditions[m];this.programManager.addAddition(h)}this.programManager.setUniform(`uMainSampler`,0)},run:function(e,t,n,r){var i=this.manager,a=i.renderer;i.startStandAloneRender(),r||=e.getPaddingCeil(),n||=a.drawingContextPool.get(t.width+r.width,t.height+r.height),n.use(),this.onRunBegin(n);var o=[t.texture];this.setupTextures(e,o,n);var s=-1,c=-1,u=-1,d=1,f=1,p=1,m=1,h=-1;if(r.left){var g=2*r.left/n.width;s-=g,u-=g}if(r.right){var _=2*r.right/n.width;m-=_,f-=_}if(r.top){var v=2*r.top/n.height;d+=v,p+=v}if(r.bottom){var y=2*r.bottom/n.height;c+=y,h+=y}var b=this.vertexBufferLayout.layout.stride,x=this.vertexBufferLayout.buffer,S=x.viewF32,C=0;S[C++]=-1,S[C++]=-1,S[C++]=l(0,s,m),S[C++]=l(0,c,h),S[C++]=-1,S[C++]=1,S[C++]=l(0,u,f),S[C++]=l(1,d,p),S[C++]=1,S[C++]=-1,S[C++]=l(1,s,m),S[C++]=l(0,c,h),S[C++]=1,S[C++]=1,S[C++]=l(1,u,f),S[C++]=l(1,d,p),x.update(b*4);var w=this.programManager;this.updateShaderConfig(e,n);var T=w.getCurrentProgramSuite();if(T){var E=T.program,D=T.vao;this.setupUniforms(e,n),w.applyUniforms(E),a.drawElements(n,o,E,D,4,0)}return t.release(),this.onRunEnd(n),n},updateShaderConfig:function(e,t){},setupTextures:function(e,t,n){},setupUniforms:function(e,t){}});function l(e,t,n){return t=(1/t+1)*.5,n=(1/n+1)*.5,t+e*(n-t)}t.exports=c})),Ke=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
precision mediump float;
#pragma phaserTemplate(fragmentDefine)
uniform vec2 uResolution;
uniform float uCameraZoom;
varying vec4 lightPosition;
varying vec4 lightColor;
varying float lightRadius;
varying float lightAttenuation;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec2 center = (lightPosition.xy + 1.0) * (uResolution.xy * 0.5);
    float distToSurf = length(center - gl_FragCoord.xy);
    float radius = 1.0 - distToSurf / (lightRadius * uCameraZoom);
    float intensity = smoothstep(0.0, 1.0, radius * lightAttenuation);
    vec4 color = vec4(intensity, intensity, intensity, 0.0) * lightColor;
    #pragma phaserTemplate(fragmentProcess)
    gl_FragColor = vec4(color.rgb * lightColor.a, color.a);
}`})),qe=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
precision mediump float;
#pragma phaserTemplate(vertexDefine)
uniform mat4 uProjectionMatrix;
attribute vec2 inPosition;
attribute vec2 inLightPosition;
attribute vec4 inLightColor;
attribute float inLightRadius;
attribute float inLightAttenuation;
varying vec4 lightPosition;
varying vec4 lightColor;
varying float lightRadius;
varying float lightAttenuation;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(vertexHeader)
void main ()
{
    lightColor = inLightColor;
    lightRadius = inLightRadius;
    lightAttenuation = inLightAttenuation;
    lightPosition = uProjectionMatrix * vec4(inLightPosition, 1.0, 1.0);
    gl_Position = uProjectionMatrix * vec4(inPosition, 1.0, 1.0);
    #pragma phaserTemplate(vertexProcess)
}`})),Je=e(((e,t)=>{var n=x(),r=We(),i=Ge(),a=Q(),o=Te();t.exports=new n({Extends:a,initialize:function(e,t,n){var s=e.renderer,c=s.gl;n=this._copyAndCompleteConfig(e,n||{},t);var l=n.name;if(!l)throw Error(`BatchHandler must have a name`);a.call(this,l,e),this.instancesPerBatch=-1,this.verticesPerInstance=n.verticesPerInstance;var u=Math.floor(65536/this.verticesPerInstance),d=n.instancesPerBatch||s.config.batchSize||u;this.instancesPerBatch=Math.min(d,u),this.indicesPerInstance=n.indicesPerInstance,this.bytesPerIndexPerInstance=this.indicesPerInstance*Uint16Array.BYTES_PER_ELEMENT,this.maxTexturesPerBatch=1,this.topology=n.topology||c.TRIANGLE_STRIP,this.manager.on(o.SET_PARALLEL_TEXTURE_UNITS,this.updateTextureCount,this),s.glWrapper.updateVAO({vao:null}),this.indexBuffer=s.createIndexBuffer(this._generateElementIndices(this.instancesPerBatch),n.indexBufferDynamic?c.DYNAMIC_DRAW:c.STATIC_DRAW);var f=n.vertexBufferLayout;if(f.count=this.instancesPerBatch*this.verticesPerInstance,this.vertexBufferLayout=new i(s,f,null),this.programManager=new r(s,[this.vertexBufferLayout],this.indexBuffer),this.programManager.setBaseShader(n.shaderName,n.vertexSource,n.fragmentSource),n.shaderAdditions)for(var p=0;p<n.shaderAdditions.length;p++){var m=n.shaderAdditions[p];this.programManager.addAddition(m)}if(n.shaderFeatures)for(p=0;p<n.shaderFeatures.length;p++)this.programManager.addFeature(n.shaderFeatures[p]);this.bytesPerInstance=this.vertexBufferLayout.layout.stride*this.verticesPerInstance,this.floatsPerInstance=this.bytesPerInstance/Float32Array.BYTES_PER_ELEMENT,this.currentBatchEntry={start:0,count:0,unit:0,texture:[]},this.batchEntries=[],this.instanceCount=0,this.updateTextureCount(e.maxParallelTextureUnits),this.resize(s.width,s.height),s.on(o.RESIZE,this.resize,this)},_copyAndCompleteConfig:function(e,t,n){var r={};r.name=t.name||n.name,r.verticesPerInstance=t.verticesPerInstance||n.verticesPerInstance,r.indicesPerInstance=t.indicesPerInstance||n.indicesPerInstance,r.topology=t.topology||n.topology,r.shaderName=t.shaderName||n.shaderName,r.vertexSource=t.vertexSource||n.vertexSource,r.fragmentSource=t.fragmentSource||n.fragmentSource,r.shaderAdditions=t.shaderAdditions||n.shaderAdditions,Array.isArray(r.shaderAdditions)&&(r.shaderAdditions=r.shaderAdditions.map(function(e){return Object.assign({},e)})),r.shaderFeatures=t.shaderFeatures||n.shaderFeatures,r.indexBufferDynamic=t.indexBufferDynamic||n.indexBufferDynamic,r.instancesPerBatch=t.instancesPerBatch,r.maxTexturesPerBatch=t.maxTexturesPerBatch;var i=t.vertexBufferLayout||n.vertexBufferLayout;r.vertexBufferLayout={},r.vertexBufferLayout.usage=i.usage,r.vertexBufferLayout.layout=[];for(var a=t.vertexBufferLayoutRemove||[],o=0;o<i.layout.length;o++){var s=i.layout[o];a.indexOf(s.name)===-1&&(r.vertexBufferLayout.layout[o]={name:s.name,size:s.size||1,type:s.type||`FLOAT`,normalized:s.normalized||!1})}if(t.vertexBufferLayoutAdd){var c=t.vertexBufferLayoutAdd||[];for(o=0;o<c.length;o++){var l=c[o];r.vertexBufferLayout.layout.push({name:l.name,size:l.size||1,type:l.type||`FLOAT`,normalized:l.normalized||!1})}}return r},_generateElementIndices:function(e){return new ArrayBuffer(e*this.bytesPerInstance)},resize:function(e,t){},updateTextureCount:function(e){},run:function(e){},batch:function(){}})})),Ye=e(((e,t)=>{var n=x(),r=Ke(),i=qe(),a=Je();t.exports=new n({Extends:a,initialize:function(e,t){a.call(this,e,this.defaultConfig,t),this._emptyTextures=[]},defaultConfig:{name:`BatchHandlerPointLight`,verticesPerInstance:4,indicesPerInstance:6,shaderName:`POINTLIGHT`,vertexSource:i,fragmentSource:r,vertexBufferLayout:{usage:`DYNAMIC_DRAW`,layout:[{name:`inPosition`,size:2},{name:`inLightPosition`,size:2},{name:`inLightRadius`,size:1},{name:`inLightAttenuation`,size:1},{name:`inLightColor`,size:4}]}},_generateElementIndices:function(e){for(var t=new ArrayBuffer(e*6*2),n=new Uint16Array(t),r=0,i=0;i<e;i++){var a=i*4;n[r++]=a,n[r++]=a,n[r++]=a+1,n[r++]=a+2,n[r++]=a+3,n[r++]=a+3}return t},setupUniforms:function(e){var t=this.programManager,n=e.width,r=e.height;t.setUniform(`uCameraZoom`,e.camera.zoom),t.setUniform(`uResolution`,[n,r]),e.renderer.setProjectionMatrixFromDrawingContext(e),t.setUniform(`uProjectionMatrix`,e.renderer.projectionMatrix.val)},run:function(e){var t=this.instanceCount;if(t!==0){this.onRunBegin(e);var n=this.programManager,r=n.getCurrentProgramSuite();if(r){var i=r.program,a=r.vao;this.setupUniforms(e),n.applyUniforms(i),this.vertexBufferLayout.buffer.update(this.instanceCount*this.bytesPerInstance),this.manager.renderer.drawElements(e,this._emptyTextures,i,a,t*this.indicesPerInstance,0)}this.instanceCount=0,this.onRunEnd(e)}},batch:function(e,t,n,r,i,a,o,s,c,l,u,d){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e);var f=t.color,p=t.intensity,m=t.radius,h=t.attenuation,g=f.r*p,_=f.g*p,v=f.b*p,y=t.alpha,b=this.instanceCount*this.floatsPerInstance,x=this.vertexBufferLayout.buffer.viewF32;x[b++]=i,x[b++]=a,x[b++]=u,x[b++]=d,x[b++]=m,x[b++]=h,x[b++]=g,x[b++]=_,x[b++]=v,x[b++]=y,x[b++]=n,x[b++]=r,x[b++]=u,x[b++]=d,x[b++]=m,x[b++]=h,x[b++]=g,x[b++]=_,x[b++]=v,x[b++]=y,x[b++]=c,x[b++]=l,x[b++]=u,x[b++]=d,x[b++]=m,x[b++]=h,x[b++]=g,x[b++]=_,x[b++]=v,x[b++]=y,x[b++]=o,x[b++]=s,x[b++]=u,x[b++]=d,x[b++]=m,x[b++]=h,x[b++]=g,x[b++]=_,x[b++]=v,x[b++]=y,this.instanceCount++,this.instanceCount===this.instancesPerBatch&&this.run(e)}})})),Xe=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(fragmentDefine)
uniform vec2 uResolution;
varying vec2 outTexCoord;
varying float outTexDatum;
varying vec4 outTintEffect;
varying vec4 outTint;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    #pragma phaserTemplate(fragmentProcess)
    gl_FragColor = fragColor;
}`})),Ze=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(vertexDefine)
uniform mat4 uProjectionMatrix;
uniform vec2 uResolution;
attribute vec2 inPosition;
attribute vec2 inTexCoord;
attribute float inTexDatum;
attribute vec4 inTintEffect;
attribute vec4 inTint;
varying vec2 outTexCoord;
varying float outTexDatum;
varying vec4 outTintEffect;
varying vec4 outTint;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(vertexHeader)
void main ()
{
    gl_Position = uProjectionMatrix * vec4(inPosition, 1.0, 1.0);
    outTexCoord = inTexCoord;
    outTexDatum = inTexDatum;
    outTint = inTint;
    outTintEffect = inTintEffect * vec4(1.0, 1.0, 1.0, 255.0); // Denormalize tint mode to an integer.
    #pragma phaserTemplate(vertexProcess)
}`})),Qe=e(((e,t)=>{t.exports=`vec4 applyAlphaDiscard(vec4 fragColor)
{
    #ifdef ALPHA_DISCARD_STRATEGY_THRESHOLD
    if (fragColor.a < ALPHA_DISCARD_STRATEGY_THRESHOLD)
    {
        discard;
    }
    #endif
    #ifdef ALPHA_DISCARD_STRATEGY_DITHER
    float noise = fract(52.9829189 * fract(0.06711056 * gl_FragCoord.x + 0.00583715 * gl_FragCoord.y));
    if (noise >= fragColor.a)
    {
        discard;
    }
    #endif
    return fragColor / fragColor.a;
}`})),$e=e(((e,t)=>{var n=Qe();t.exports=function(e,t,r){var i=`AlphaDiscard`,a={fragmentHeader:n,fragmentProcess:`fragColor = applyAlphaDiscard(fragColor);`};if(t)i+=`Dither`,a.fragmentDefine=`#define ALPHA_DISCARD_STRATEGY_DITHER`;else if(r){i+=`Threshold_`+r;var o=r.toString();Math.round(r)===r&&(o+=`.`),a.fragmentDefine=`#define ALPHA_DISCARD_STRATEGY_THRESHOLD `+o}else e=!0;return{name:i,additions:a,tags:[`ALPHA_DISCARD`],disable:!!e}}})),et=e(((e,t)=>{t.exports=`vec4 applyLighting (vec4 fragColor, vec3 normal)
{
    vec4 lighting = getLighting(fragColor, normal);
    return fragColor * vec4(lighting.rgb * lighting.a, lighting.a);
}`})),tt=e(((e,t)=>{var n=et();t.exports=function(e){return{name:`ApplyLighting`,additions:{fragmentHeader:n,fragmentProcess:`fragColor = applyLighting(fragColor, normal);`},tags:[`LIGHTING`],disable:!!e}}})),nt=e(((e,t)=>{t.exports=`vec4 applyTint(vec4 texture)
{
    if (texture.a <= 0.0)
    {
        return vec4(0.0);
    }
    float tintMode = outTintEffect.a;
    vec3 unpremultTexture = texture.rgb / texture.a;
    float alpha = texture.a * outTint.a;
    vec3 color = vec3(unpremultTexture);
    if (tintMode == 0.0) {
        color *= outTint.bgr;
    }
    else if (tintMode == 1.0) {
        color = outTint.bgr;
    }
    else if (tintMode == 2.0) {
        color += outTint.bgr;
    }
    else if (tintMode == 4.0) {
        color = 1.0 - (1.0 - unpremultTexture) * (1.0 - outTint.bgr);
    }
    else if (tintMode == 5.0) {
        color = vec3(
            unpremultTexture.r < 0.5 ? 2.0 * outTint.b * unpremultTexture.r : 1.0 - 2.0 * (1.0 - outTint.b) * (1.0 - unpremultTexture.r),
            unpremultTexture.g < 0.5 ? 2.0 * outTint.g * unpremultTexture.g : 1.0 - 2.0 * (1.0 - outTint.g) * (1.0 - unpremultTexture.g),
            unpremultTexture.b < 0.5 ? 2.0 * outTint.r * unpremultTexture.b : 1.0 - 2.0 * (1.0 - outTint.r) * (1.0 - unpremultTexture.b)
        );
    }
    else if (tintMode == 6.0) {
        color = vec3(
            outTint.b < 0.5 ? 2.0 * outTint.b * unpremultTexture.r : 1.0 - 2.0 * (1.0 - outTint.b) * (1.0 - unpremultTexture.r),
            outTint.g < 0.5 ? 2.0 * outTint.g * unpremultTexture.g : 1.0 - 2.0 * (1.0 - outTint.g) * (1.0 - unpremultTexture.g),
            outTint.r < 0.5 ? 2.0 * outTint.r * unpremultTexture.b : 1.0 - 2.0 * (1.0 - outTint.r) * (1.0 - unpremultTexture.b)
        );
    }
    else if (tintMode == 7.0) {
        color = (1.0 - color) * outTintEffect.bgr + outTint.bgr * color;
    }
    else if (tintMode == 8.0) {
        color = color * outTint.bgr + outTintEffect.bgr;
    }
    return vec4(color * alpha, alpha);
}`})),rt=e(((e,t)=>{var n=nt();t.exports=function(e){return{name:`Tint`,additions:{fragmentHeader:n,fragmentProcess:`fragColor = applyTint(fragColor);`},tags:[`TINT`],disable:!!e}}})),it=e(((e,t)=>{t.exports=`struct Light
{
    vec3 position;
    vec3 color;
    float intensity;
    float radius;
    vec2 direction;
    vec3 cone; // outer cosine, inner cosine, enabled flag
};
const int kMaxLights = LIGHT_COUNT;
uniform vec4 uCamera; /* x, y, rotation, zoom */
uniform sampler2D uNormSampler;
uniform vec3 uAmbientLightColor;
uniform Light uLights[kMaxLights];
uniform int uLightCount;
#ifdef FEATURE_SELFSHADOW
uniform float uDiffuseFlatThreshold;
uniform float uPenumbra;
#endif
vec4 getLighting (vec4 fragColor, vec3 normal)
{
    vec3 finalColor = vec3(0.0);
    vec2 res = vec2(min(uResolution.x, uResolution.y)) * uCamera.w;
    #ifdef FEATURE_SELFSHADOW
    vec3 unpremultipliedColor = (fragColor.a > 0.0) ? fragColor.rgb / fragColor.a : vec3(0.0);
    float occlusionThreshold = 1.0 - ((unpremultipliedColor.r + unpremultipliedColor.g + unpremultipliedColor.b) / uDiffuseFlatThreshold);
    #endif
    for (int index = 0; index < kMaxLights; ++index)
    {
        if (index < uLightCount)
        {
            Light light = uLights[index];
            vec3 lightDir = vec3((light.position.xy / res) - (gl_FragCoord.xy / res), light.position.z / res.x);
            vec3 lightNormal = normalize(lightDir);
            float distToSurf = length(lightDir) * uCamera.w;
            float diffuseFactor = max(dot(normal, lightNormal), 0.0);
            float radius = (light.radius / res.x * uCamera.w) * uCamera.w;
            float attenuation = clamp(1.0 - distToSurf * distToSurf / (radius * radius), 0.0, 1.0);
            if (light.cone.z > 0.5)
            {
                vec2 coneVector = gl_FragCoord.xy - light.position.xy;
                float coneLength = length(coneVector);
                vec2 lightToFrag = coneLength > 0.0 ? coneVector / coneLength : light.direction;
                float coneDot = dot(lightToFrag, light.direction);
                float coneRange = abs(light.cone.y - light.cone.x);
                float coneAttenuation = coneRange < 0.0001 ? step(light.cone.y, coneDot) : smoothstep(light.cone.x, light.cone.y, coneDot);
                attenuation *= coneAttenuation;
            }
            #ifdef FEATURE_SELFSHADOW
            float occluded = smoothstep(0.0, 1.0, (diffuseFactor - occlusionThreshold) / uPenumbra);
            vec3 diffuse = light.color * diffuseFactor * occluded;
            #else
            vec3 diffuse = light.color * diffuseFactor;
            #endif
            finalColor += (attenuation * diffuse) * light.intensity;
        }
    }
    vec4 colorOutput = vec4(uAmbientLightColor + finalColor, 1.0);
    return colorOutput;
}`})),at=e(((e,t)=>{var n=it();t.exports=function(e){return{name:`DefineLights`,additions:{fragmentDefine:`#define LIGHT_COUNT 1`,fragmentHeader:n},tags:[`LIGHTING`],disable:!!e}}})),ot=e(((e,t)=>{t.exports=function(e,t){return{name:e+`TexCount`,additions:{fragmentDefine:`#define TEXTURE_COUNT `+e},tags:[`TexCount`],disable:!!t}}})),st=e(((e,t)=>{t.exports=`vec3 getNormalFromMap (vec2 texCoord)
{
    vec3 normalMap = texture2D(uNormSampler, texCoord).rgb;
    return normalize(outInverseRotationMatrix * vec3(normalMap * 2.0 - 1.0));
}`})),ct=e(((e,t)=>{var n=st();t.exports=function(e){return{name:`NormalMap`,additions:{fragmentHeader:n,fragmentProcess:`vec3 normal = getNormalFromMap(texCoord);`},tags:[`LIGHTING`],disable:!!e}}})),lt=e(((e,t)=>{t.exports=function(e){return{name:`TexCoordOut`,additions:{fragmentProcess:`vec2 texCoord = outTexCoord;
#pragma phaserTemplate(texCoord)`},tags:[`TEXCOORD`],disable:!!e}}})),ut=e(((e,t)=>{t.exports=`uniform vec2 uMainResolution[TEXTURE_COUNT];
vec2 getTexRes ()
{
    #if TEXTURE_COUNT == 1
    float texId = 0.0;
    #else
    float texId = floor(outTexDatum + 0.5);
    #endif
    #pragma phaserTemplate(texIdProcess)
    vec2 texRes = vec2(0.0);
    for (int i = 0; i < TEXTURE_COUNT; i++)
    {
        if (texId == float(i))
        {
            texRes = uMainResolution[i];
            break;
        }
    }
    return texRes;
}`})),dt=e(((e,t)=>{var n=ut();t.exports=function(e){return{name:`GetTexRes`,additions:{fragmentHeader:n},tags:[`TEXRES`],disable:!!e}}})),ft=e(((e,t)=>{t.exports=`uniform sampler2D uMainSampler[TEXTURE_COUNT];
vec4 getTexture (vec2 texCoord)
{
    #if TEXTURE_COUNT == 1
    return texture2D(uMainSampler[0], texCoord);
    #else
    float texId = floor(outTexDatum + 0.5);
    if (texId == 0.0) return texture2D(uMainSampler[0], texCoord);
    #define ELSE_TEX_CASE(INDEX) else if (texId == float(INDEX)) return texture2D(uMainSampler[INDEX], texCoord);
    #pragma phaserTemplate(texIdProcess)
    else return vec4(0.0, 0.0, 0.0, 0.0);
    #endif
}`})),pt=e(((e,t)=>{var n=ft();t.exports=function(e,t){e===void 0&&(e=1);for(var r=``,i=1;i<e;i++)r+=`ELSE_TEX_CASE(`+i+`)
`;var a=n.replace(`#pragma phaserTemplate(texIdProcess)`,r);return{name:`GetTexture`+e,additions:{fragmentHeader:a,fragmentProcess:`vec4 fragColor = getTexture(texCoord);`},tags:[`TEXTURE`],disable:!!t}}})),mt=e(((e,t)=>{t.exports=`float inverseRotation = -rotation - uCamera.z;
float irSine = sin(inverseRotation);
float irCosine = cos(inverseRotation);
outInverseRotationMatrix = mat3(
    irCosine, irSine, 0.0,
    -irSine, irCosine, 0.0,
    0.0, 0.0, 1.0
);`})),ht=e(((e,t)=>{var n=mt();t.exports=function(e){return{name:`OutInverseRotation`,additions:{vertexHeader:`uniform vec4 uCamera;`,vertexProcess:n,outVariables:`varying mat3 outInverseRotationMatrix;`},tags:[`LIGHTING`],disable:!!e}}})),gt=e(((e,t)=>{t.exports=function(e){return{name:`RotDatum`,additions:{vertexProcess:`float rotation = inTexDatum;`},tags:[`LIGHTING`],disable:!!e}}})),_t=e(((e,t)=>{t.exports=`vec2 v2len (vec2 a, vec2 b)
{
    return sqrt(a*a+b*b);
}
vec2 getBlockyTexCoord (vec2 texCoord, vec2 texRes) {
    texCoord *= texRes;
    vec2 seam = floor(texCoord + 0.5);
    texCoord = (texCoord - seam) / v2len(dFdx(texCoord), dFdy(texCoord)) + seam;
    texCoord = clamp(texCoord, seam-.5, seam+.5);
    return texCoord / texRes;
}`})),vt=e(((e,t)=>{var n=_t();t.exports=function(e){return{name:`SmoothPixelArt`,additions:{extensions:`#extension GL_OES_standard_derivatives : enable`,fragmentHeader:n,texCoord:`texCoord = getBlockyTexCoord(texCoord, getTexRes());`},disable:!!e}}})),yt=e(((e,t)=>{var n=F(),r=x(),i=w(),a=Z(),o=Xe(),s=Ze(),c=$e(),l=tt(),u=rt(),d=at(),f=ot(),p=ct(),m=lt(),h=dt(),g=pt(),_=ht(),v=gt(),y=vt(),b=Je(),S=a.getTintAppendFloatAlpha;t.exports=new r({Extends:b,initialize:function(e,t){this.renderOptions={alphaStrategy:`keep`,multiTexturing:!1,texRes:!1,lighting:!1,selfShadow:!1,selfShadowPenumbra:0,selfShadowThreshold:0,smoothPixelArt:!1},b.call(this,e,this.defaultConfig,t),this.programManager.setUniform(`uMainSampler[0]`,this.manager.renderer.textureUnitIndices),this.nextRenderOptions=i(this.renderOptions),this._renderOptionsChanged=!1,this._lightVector=new n,this._resolution=[0,0],this._textureResolutions=[],this._textureCountAdditions=[],this._batchEntryPool=[]},defaultConfig:{name:`BatchHandlerQuad`,verticesPerInstance:4,indicesPerInstance:6,shaderName:`STANDARD`,vertexSource:s,fragmentSource:o,shaderAdditions:[m(),h(!0),y(!0),f(1),g(),u(),d(!0),v(!0),_(!0),p(!0),l(!0),c(!0)],vertexBufferLayout:{usage:`DYNAMIC_DRAW`,layout:[{name:`inPosition`,size:2},{name:`inTexCoord`,size:2},{name:`inTexDatum`},{name:`inTintEffect`,size:4,type:`UNSIGNED_BYTE`,normalized:!0},{name:`inTint`,size:4,type:`UNSIGNED_BYTE`,normalized:!0}]}},_generateElementIndices:function(e){for(var t=new ArrayBuffer(e*6*2),n=new Uint16Array(t),r=0,i=0;i<e;i++){var a=i*4;n[r++]=a,n[r++]=a,n[r++]=a+1,n[r++]=a+2,n[r++]=a+3,n[r++]=a+3}return t},updateTextureCount:function(e){var t=this.manager.renderer;e===void 0&&(e=t.maxTextures);var n=Math.max(1,Math.min(e,t.maxTextures));if(n!==this.maxTexturesPerBatch){if(n<this.currentBatchEntry.unit&&this.manager.currentBatchNode===this&&this.manager.finishBatch(),this.maxTexturesPerBatch=n,this.renderOptions.multiTexturing){var r=this.programManager,i=r.getAdditionsByTag(`TEXTURE`)[0];i&&r.replaceAddition(i.name,g(this.maxTexturesPerBatch))}this.resize(t.width,t.height)}},setupUniforms:function(e){var t=this.programManager,n=this.renderOptions,r=this._resolution;r[0]=e.width,r[1]=e.height,t.setUniform(`uResolution`,r),e.renderer.setProjectionMatrixFromDrawingContext(e),t.setUniform(`uProjectionMatrix`,e.renderer.projectionMatrix.val),this.renderOptions.lighting&&a.updateLightingUniforms(n.lighting,e,t,1,this._lightVector,n.selfShadow,n.selfShadowPenumbra,n.selfShadowThreshold)},setupTextureUniforms:function(e){var t=this.programManager,n=this._textureResolutions,r=this.renderOptions.multiTexturing?e.length:1;n.length=r*2;for(var i=0;i<r;i++)n[i*2]=e[i].width,n[i*2+1]=e[i].height;t.setUniform(`uMainResolution[0]`,n)},finalizeTextureCount:function(e){this.renderOptions.lighting&&(e=1);var t=this._textureCountAdditions,n=t[e];n||(n=[g(e),f(e)],t[e]=n);for(var r=n[0],i=n[1],a=this.programManager.currentConfig.additions,o=!1,s=!1,c=0;c<a.length;c++){var l=a[c];if(l===r)o=!0;else if(l===i)s=!0;else{var u=l.tags;u&&(!o&&u.indexOf(`TEXTURE`)!==-1?(a[c]=r,o=!0):!s&&u.indexOf(`TexCount`)!==-1&&(a[c]=i,s=!0))}if(o&&s)break}},updateRenderOptions:function(e){var t=this.nextRenderOptions,n=this.renderOptions,r=!1;e.alphaStrategy!==n.alphaStrategy&&(t.alphaStrategy=e.alphaStrategy,r=!0);var i=!!e.multiTexturing&&!e.lighting;i!==n.multiTexturing&&(t.multiTexturing=i,r=!0);var a=!!e.lighting;a!==n.lighting&&(t.lighting=a,r=!0);var o=a&&e.lighting.selfShadow&&e.lighting.selfShadow.enabled;o!==n.selfShadow&&(t.selfShadow=o,r=!0);var s=o?e.lighting.selfShadow.penumbra:0;s!==n.selfShadowPenumbra&&(t.selfShadowPenumbra=s,r=!0);var c=o?e.lighting.selfShadow.diffuseFlatThreshold:0;c!==n.selfShadowThreshold&&(t.selfShadowThreshold=c,r=!0);var l=!!e.smoothPixelArt;l!==n.smoothPixelArt&&(t.smoothPixelArt=l,t.texRes=l,r=!0),this._renderOptionsChanged=r},updateShaderConfig:function(){var e=this.programManager,t=this.renderOptions,n=this.nextRenderOptions,r;if(t.alphaStrategy!==n.alphaStrategy){var i=n.alphaStrategy;t.alphaStrategy=i;var a=e.getAdditionsByTag(`ALPHA_DISCARD`)[0];if(a){var o=i===`keep`,s=i===`dither`,l=typeof i==`number`?i:void 0;e.replaceAddition(a.name,c(o,s,l))}}if(t.multiTexturing!==n.multiTexturing){var u=n.multiTexturing;t.multiTexturing=u;var d=e.getAdditionsByTag(`TexCount`)[0];d&&e.replaceAddition(d.name,f(u?this.maxTexturesPerBatch:1));var p=e.getAdditionsByTag(`TEXTURE`)[0];p&&e.replaceAddition(p.name,g(u?this.maxTexturesPerBatch:1))}if(t.lighting!==n.lighting){var m=n.lighting;t.lighting=m;var h=e.getAdditionsByTag(`LIGHTING`);for(r=0;r<h.length;r++){var _=h[r];_.disable=!m}if(m){var v=e.getAddition(`DefineLights`);v&&(v.additions.fragmentDefine=`#define LIGHT_COUNT `+this.manager.renderer.config.maxLights)}}if(t.selfShadow!==n.selfShadow){var y=n.selfShadow;t.selfShadow=y,y?e.addFeature(`SELFSHADOW`):e.removeFeature(`SELFSHADOW`)}if(t.selfShadowPenumbra=n.selfShadowPenumbra,t.selfShadowThreshold=n.selfShadowThreshold,t.smoothPixelArt!==n.smoothPixelArt){var b=n.smoothPixelArt;t.smoothPixelArt=b;var x=e.getAddition(`SmoothPixelArt`);x&&(x.disable=!b)}if(t.texRes!==n.texRes){var S=n.texRes;t.texRes=S;var C=e.getAddition(`GetTexRes`);C&&(C.disable=!S)}},run:function(e){if(this.instanceCount!==0){this.onRunBegin(e),this.pushCurrentBatchEntry();var t=this.programManager,n=this.bytesPerIndexPerInstance,r=this.indicesPerInstance,i=this.manager.renderer,a=this.vertexBufferLayout.buffer,o=this.batchEntries,s=this._batchEntryPool,c=this.renderOptions.texRes;a.update(this.instanceCount*this.bytesPerInstance),this.setupUniforms(e);for(var l=o.length,u=null,d=-1,f=null,p=0;p<l;p++){var m=o[p];if(m.unit===d&&u||(this.finalizeTextureCount(m.unit),u=t.getCurrentProgramSuite(),d=m.unit),u){var h=u.program,g=u.vao;c&&this.setupTextureUniforms(m.texture),(c||h!==f)&&(t.applyUniforms(h),f=h),i.drawElements(e,m.texture,h,g,m.count*r,m.start*n,this.topology)}m.texture.length=0,s.push(m)}this.instanceCount=0,this.currentBatchEntry.start=0,o.length=0,this.onRunEnd(e)}},batch:function(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,C,w){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e),y.alphaStrategy=e.alphaStrategy,this.updateRenderOptions(y),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());var T=this.batchTextures(t,y);b===void 0?(b=m<<24,x=b,C=b,w=b):(b=S(b,m/255),x=S(x,m/255),C=S(C,m/255),w=S(w,m/255));var E=this.instanceCount*this.floatsPerInstance,D=this.vertexBufferLayout.buffer,O=D.viewF32,k=D.viewU32;O[E++]=i,O[E++]=a,O[E++]=u,O[E++]=d+p,O[E++]=T,k[E++]=x,k[E++]=g,O[E++]=n,O[E++]=r,O[E++]=u,O[E++]=d,O[E++]=T,k[E++]=b,k[E++]=h,O[E++]=c,O[E++]=l,O[E++]=u+f,O[E++]=d+p,O[E++]=T,k[E++]=w,k[E++]=v,O[E++]=o,O[E++]=s,O[E++]=u+f,O[E++]=d,O[E++]=T,k[E++]=C,k[E++]=_,this.instanceCount++,this.currentBatchEntry.count++,this.instanceCount===this.instancesPerBatch&&this.run(e)},batchQuad:function(e,t,n,r,i,a){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e),a.alphaStrategy=e.alphaStrategy,this.updateRenderOptions(a),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());var o=this.batchTextures(t,a),s=r.u0,c=r.v0,l=s+(r.u1-s),u=c+(r.v1-c),d=this.instanceCount*this.floatsPerInstance,f=this.vertexBufferLayout.buffer,p=f.viewF32,m=f.viewU32;p[d++]=n[2],p[d++]=n[3],p[d++]=s,p[d++]=u,p[d++]=o,m[d++]=i[5],m[d++]=i[1],p[d++]=n[0],p[d++]=n[1],p[d++]=s,p[d++]=c,p[d++]=o,m[d++]=i[4],m[d++]=i[0],p[d++]=n[4],p[d++]=n[5],p[d++]=l,p[d++]=u,p[d++]=o,m[d++]=i[7],m[d++]=i[3],p[d++]=n[6],p[d++]=n[7],p[d++]=l,p[d++]=c,p[d++]=o,m[d++]=i[6],m[d++]=i[2],this.instanceCount++,this.currentBatchEntry.count++,this.instanceCount===this.instancesPerBatch&&this.run(e)},batchWithUV:function(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,C,w,T,E,D,O){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e),w.alphaStrategy=e.alphaStrategy,this.updateRenderOptions(w),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());var k=this.batchTextures(t,w);T===void 0?(T=v<<24,E=T,D=T,O=T):(T=S(T,v/255),E=S(E,v/255),D=S(D,v/255),O=S(O,v/255));var A=this.instanceCount*this.floatsPerInstance,j=this.vertexBufferLayout.buffer,M=j.viewF32,N=j.viewU32;M[A++]=i,M[A++]=a,M[A++]=f,M[A++]=p,M[A++]=k,N[A++]=E,N[A++]=b,M[A++]=n,M[A++]=r,M[A++]=u,M[A++]=d,M[A++]=k,N[A++]=T,N[A++]=y,M[A++]=c,M[A++]=l,M[A++]=g,M[A++]=_,M[A++]=k,N[A++]=O,N[A++]=C,M[A++]=o,M[A++]=s,M[A++]=m,M[A++]=h,M[A++]=k,N[A++]=D,N[A++]=x,this.instanceCount++,this.currentBatchEntry.count++,this.instanceCount===this.instancesPerBatch&&this.run(e)},batchTextures:function(e,t){var n=this.renderOptions,r=0,i=this.currentBatchEntry;if(n.multiTexturing)r=e.batchUnit,r===-1&&(i.texture.length===this.maxTexturesPerBatch&&(this.pushCurrentBatchEntry(),i=this.currentBatchEntry),r=i.unit,e.batchUnit=r,i.texture[r]=e,i.unit++);else if(n.lighting){r=t.lighting.normalMapRotation;var a=t.lighting.normalGLTexture;(i.texture[0]!==e||i.texture[1]!==a)&&(this.pushCurrentBatchEntry(),i=this.currentBatchEntry,e.batchUnit=0,a.batchUnit=1,i.texture[0]=e,i.texture[1]=a,i.unit=2)}else i.texture[0]!==e&&(this.pushCurrentBatchEntry(),i=this.currentBatchEntry,e.batchUnit=0,i.texture[0]=e,i.unit=1);return r},pushCurrentBatchEntry:function(){if(!(this.currentBatchEntry.count<1)){this.batchEntries.push(this.currentBatchEntry);for(var e=this.currentBatchEntry.texture,t=0;t<e.length;t++)e[t].batchUnit=-1;var n=this._batchEntryPool.pop();n?(n.start=this.instanceCount,n.count=0,n.unit=0):n={start:this.instanceCount,count:0,unit:0,texture:[]},this.currentBatchEntry=n}}})})),bt=e(((e,t)=>{var n=x(),r=yt();t.exports=new n({Extends:r,initialize:function(e,t){t===void 0&&(t={}),t.name||(t.name=`BatchHandlerQuadSingle`),t.shaderName||(t.shaderName=`STANDARD_SINGLE`),t.instancesPerBatch||(t.instancesPerBatch=1),r.call(this,e,t)}})})),xt=e(((e,t)=>{t.exports=function(e){return{name:`FlatNormal`,additions:{fragmentProcess:`vec3 normal = vec3(0.0, 0.0, 1.0);`},tags:[`LIGHTING`],disable:!!e}}})),St=e(((e,t)=>{t.exports=function(e){return{name:`ShapeGradient`,additions:{vertexDefine:`#define FEATURE_GRADIENT`,fragmentDefine:`#define FEATURE_GRADIENT`},tags:[`GRADIENT`],disable:!!e}}})),Ct=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(fragmentDefine)
uniform vec2 uResolution;
uniform float uEdgeSoftness;
uniform vec4 uFragToContext;
#ifdef FEATURE_GRADIENT
uniform sampler2D uRampSampler;
uniform float uRampRows;
#endif
varying vec4 outTint;
varying vec4 outLocal;
varying vec4 outShape;
varying vec4 outRadii;
varying vec4 outLineA;
varying vec4 outLineB;
varying vec4 outMetric;
#ifdef FEATURE_GRADIENT
varying vec2 outGradient;
#endif
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(fragmentHeader)
float coverage (float dist, float pixel)
{
    return clamp(0.5 - dist / pixel, 0.0, 1.0);
}
float boxDistance (vec2 p, vec2 halfSize, vec4 radii, out vec2 normal)
{
    vec2 side = (p.x > 0.0) ? radii.yz : radii.xw;
    float radius = (p.y > 0.0) ? side.y : side.x;
    vec2 q = abs(p) - halfSize + radius;
    if (radius > 0.0 && q.x > 0.0 && q.y > 0.0)
    {
        float len = length(q);
        normal = q / len;
        return len - radius;
    }
    if (q.x > q.y)
    {
        normal = vec2(1.0, 0.0);
        return q.x - radius;
    }
    normal = vec2(0.0, 1.0);
    return q.y - radius;
}
float ellipseDistance (vec2 p, vec2 radii, float reach, out vec2 normal, out vec2 far)
{
    float least = (length(p / radii) - 1.0) * min(radii.x, radii.y);
    if (abs(least) > reach)
    {
        normal = vec2(1.0, 0.0);
        far = vec2(least, 1.0);
        return least;
    }
    vec2 pa = abs(p);
    vec2 radii2 = radii * radii;
    vec2 k = vec2(radii2.x - radii2.y, radii2.y - radii2.x) / radii;
    bool wide = (radii.x > radii.y);
    vec2 s = min(pa / radii, 1.0);
    vec2 t = (wide) ? vec2(s.x, sqrt(1.0 - s.x * s.x)) : vec2(sqrt(1.0 - s.y * s.y), s.y);
    for (int i = 0; i < 3; i++)
    {
        vec2 e = k * t * t * t;
        vec2 r = radii * t - e;
        vec2 q = pa - e;
        vec2 next = clamp((q * (length(r) / max(length(q), 0.000001)) + e) / radii, 0.0, 1.0);
        float len = length(next);
        t = (len > 0.0) ? next / len : t;
    }
    vec2 nearest = radii * t;
    vec2 gradient = t / radii;
    normal = gradient / length(gradient);
    vec2 flip = (wide) ? vec2(1.0, -1.0) : vec2(-1.0, 1.0);
    vec2 farNormal = normal * flip;
    far = vec2(dot(pa - nearest * flip, farNormal), dot(normal, farNormal));
    return dot(pa - nearest, normal);
}
float corner (float a, float b, float facing)
{
    float both = a * b;
    return (facing < 0.0) ? mix(both, max(a + b - 1.0, 0.0), -facing) : mix(both, min(a, b), facing);
}
float wedgeCoverage (vec2 p, vec4 wedge, vec2 pixel)
{
    vec2 mid = wedge.xy;
    vec2 edge = wedge.zw;
    bool reflex = (edge.x < 0.0);
    if (reflex)
    {
        mid = -mid;
        edge.x = -edge.x;
    }
    vec2 across = vec2(-mid.y, mid.x) * edge.x;
    vec2 along = mid * -edge.y;
    vec2 normal1 = along + across;
    vec2 normal2 = along - across;
    float both = corner(
        coverage(dot(p, normal1), length(normal1 * pixel)),
        coverage(dot(p, normal2), length(normal2 * pixel)),
        edge.y * edge.y - edge.x * edge.x
    );
    return (reflex) ? 1.0 - both : both;
}
float lineCoverage (vec2 p, vec2 pixel, float halfLength, float halfWidth, vec2 turn, float join)
{
    float past = abs(p.x) - halfLength;
    if (join < 0.5)
    {
        float across = abs(p.y);
        return (coverage(across - halfWidth, pixel.y) - coverage(across + halfWidth, pixel.y)) * coverage(past, pixel.x);
    }
    if (join > 2.5 && past > 0.0)
    {
        vec2 fromEnd = vec2(past, p.y);
        float distance = length(fromEnd);
        return coverage(distance - halfWidth, length(fromEnd * pixel) / max(distance, 0.0001));
    }
    float cosTurn = turn.x * turn.x - turn.y * turn.y;
    float sinTurn = 2.0 * turn.x * turn.y;
    float side = (turn.y > 0.0) ? -1.0 : 1.0;
    float own = side * p.y;
    float other = side * (p.y * cosTurn - past * sinTurn);
    float pixelOther = length(vec2(sinTurn, cosTurn) * pixel);
    float outer = corner(
        coverage(own - halfWidth, pixel.y),
        coverage(other - halfWidth, pixelOther),
        cosTurn
    );
    if (join > 1.5 && join < 2.5)
    {
        float bevel = past * abs(turn.y) + own * turn.x - halfWidth * turn.x;
        outer = corner(outer, coverage(bevel, length(turn.yx * pixel)), turn.x);
    }
    float out1 = coverage(own + halfWidth, pixel.y);
    float inner = (out1 < 1.0) ? corner(out1, coverage(other + halfWidth, pixelOther), cosTurn) : 1.0;
    return max(outer - inner, 0.0);
}
bool lineBefore (vec2 pos, vec2 from, vec2 joint, vec2 to, vec3 metric)
{
    vec2 p = pos - joint;
    vec2 a = from - joint;
    vec2 b = to - joint;
    vec2 mp = vec2(metric.x * p.x + metric.y * p.y, metric.y * p.x + metric.z * p.y);
    float alongA = dot(a, mp);
    float alongB = dot(b, mp);
    float lengthA = dot(a, vec2(metric.x * a.x + metric.y * a.y, metric.y * a.x + metric.z * a.y));
    float lengthB = dot(b, vec2(metric.x * b.x + metric.y * b.y, metric.y * b.x + metric.z * b.y));
    if (alongA <= 0.0 && alongB <= 0.0)
    {
        return (alongA * alongA * lengthB <= alongB * alongB * lengthA);
    }
    float ha = clamp(alongA / lengthA, 0.0, 1.0);
    float hb = clamp(alongB / lengthB, 0.0, 1.0);
    return (ha * (ha * lengthA - 2.0 * alongA) <= hb * (hb * lengthB - 2.0 * alongB));
}
void main ()
{
    float inside = 1.0;
    float kind = outShape.w;
#ifdef FEATURE_GRADIENT
    float row = floor((kind + 0.5) / 16.0);
    kind -= row * 16.0;
    bool gradient = (kind > 7.5);
    if (gradient)
    {
        kind -= 8.0;
    }
#endif
    if (kind > 4.5)
    {
        vec2 p = outLocal.xy;
        float endJoin = floor((outShape.z + 0.5) / 4.0);
        float startJoin = outShape.z - endJoin * 4.0;
        bool atEnd = (p.x > 0.0);
        inside = lineCoverage(
            p,
            outLocal.zw * uEdgeSoftness,
            outShape.x,
            outShape.y,
            (atEnd) ? outRadii.zw : outRadii.xy,
            (atEnd) ? endJoin : startJoin
        );
        if (inside > 0.0)
        {
            vec2 pos = gl_FragCoord.xy * uFragToContext.xy + uFragToContext.zw;
            if (endJoin > 0.5 && !lineBefore(pos, outLineA.zw, outLineB.xy, outLineB.zw, outMetric.xyz))
            {
                inside = 0.0;
            }
            else if (startJoin > 0.5 && lineBefore(pos, outLineA.xy, outLineA.zw, outLineB.xy, outMetric.xyz))
            {
                inside = 0.0;
            }
        }
        if (inside <= 0.0)
        {
            discard;
        }
    }
    else if (kind > 0.5)
    {
        vec2 p = outLocal.xy;
        vec2 pixel = outLocal.zw * uEdgeSoftness;
        vec2 halfSize = outShape.xy;
        float halfStroke = outShape.z;
        vec2 normal;
        vec2 far;
        float dist;
        if (kind < 1.5)
        {
            dist = boxDistance(p, halfSize, outRadii, normal);
        }
        else if (kind < 2.5)
        {
            dist = ellipseDistance(p, halfSize, halfStroke + 2.0 * max(pixel.x, pixel.y), normal, far);
        }
        else
        {
            float len = length(p);
            normal = (len > 0.0) ? p / len : vec2(1.0, 0.0);
            dist = len - halfSize.x;
        }
        float pixelAcross = length(normal * pixel);
        if (halfStroke > 0.0)
        {
            inside = coverage(dist - halfStroke, pixelAcross) - coverage(dist + halfStroke, pixelAcross);
        }
        else
        {
            inside = coverage(dist, pixelAcross);
        }
        if (kind > 3.5)
        {
            inside = corner(
                inside,
                coverage(halfSize.x * outRadii.z - dot(p, outRadii.xy), length(outRadii.xy * pixel)),
                -outRadii.z
            );
        }
        else if (kind > 2.5)
        {
            inside *= wedgeCoverage(p, outRadii, pixel);
        }
        else if (kind > 1.5 && halfStroke <= 0.0)
        {
            inside = corner(inside, coverage(far.x, pixelAcross), far.y);
        }
        vec2 pa = abs(p);
        vec2 outer = halfSize + halfStroke;
        vec2 span = clamp(0.5 - (pa - outer) / pixel, 0.0, 1.0) - clamp(0.5 - (pa + outer) / pixel, 0.0, 1.0);
        inside = min(inside, span.x * span.y);
        if (inside <= 0.0)
        {
            discard;
        }
    }
    vec4 fill = outTint;
#ifdef FEATURE_GRADIENT
    if (gradient)
    {
        float inner = outMetric.w;
        float along = (inner < 0.0) ? outGradient.x : length(outGradient) - inner;
        vec4 ramp = texture2D(uRampSampler, vec2((clamp(along, 0.0, 1.0) * 255.0 + 0.5) / 256.0, (row + 0.5) / uRampRows));
        fill = vec4(ramp.rgb * ramp.a, ramp.a) * outTint;
    }
#endif
    vec4 fragColor = fill * inside;
    #pragma phaserTemplate(fragmentProcess)
    gl_FragColor = fragColor;
}`})),wt=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(vertexDefine)
uniform mat4 uProjectionMatrix;
uniform vec2 uResolution;
attribute vec4 inPosition;
attribute vec4 inLocal;
attribute vec4 inShape;
attribute vec4 inRadii;
attribute vec4 inTint;
attribute vec4 inLineA;
attribute vec4 inLineB;
attribute vec4 inMetric;
varying vec4 outTint;
varying vec4 outLocal;
varying vec4 outShape;
varying vec4 outRadii;
varying vec4 outLineA;
varying vec4 outLineB;
varying vec4 outMetric;
#ifdef FEATURE_GRADIENT
varying vec2 outGradient;
#endif
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(vertexHeader)
void main ()
{
    gl_Position = uProjectionMatrix * vec4(inPosition.xy, 1.0, 1.0);
    outTint = vec4(inTint.bgr * inTint.a, inTint.a);
    outLocal = inLocal;
    outShape = inShape;
    outRadii = inRadii;
    outLineA = inLineA;
    outLineB = inLineB;
    outMetric = inMetric;
#ifdef FEATURE_GRADIENT
    outGradient = inPosition.zw;
#endif
    #pragma phaserTemplate(vertexProcess)
}`})),Tt=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(fragmentDefine)
uniform vec2 uResolution;
varying vec4 outTint;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec4 fragColor = outTint;
    #pragma phaserTemplate(fragmentProcess)
    gl_FragColor = fragColor;
}`})),Et=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(vertexDefine)
uniform mat4 uProjectionMatrix;
uniform vec2 uResolution;
attribute vec2 inPosition;
attribute vec4 inTint;
varying vec4 outTint;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(vertexHeader)
void main ()
{
    gl_Position = uProjectionMatrix * vec4(inPosition, 1.0, 1.0);
    outTint = vec4(inTint.bgr * inTint.a, inTint.a);
    #pragma phaserTemplate(vertexProcess)
}`})),Dt=e(((e,t)=>{var n=F(),r=x(),i=$e(),a=tt(),o=at(),s=xt(),c=Tt(),l=Et(),u=Z(),d=Je();t.exports=new r({Extends:d,initialize:function(e,t){d.call(this,e,this.defaultConfig,t),this._emptyTextures=[],this.textures=this._emptyTextures,this.vertexCount=0,this._lightVector=new n,this.renderOptions={alphaStrategy:`keep`,lighting:!1},this.nextRenderOptions={alphaStrategy:`keep`,lighting:!1},this._renderOptionsChanged=!1,this._passID=0,this._vertexPasses=[],this._vertexSlots=[]},defaultConfig:{name:`BatchHandlerTriFlat`,verticesPerInstance:3,indicesPerInstance:3,topology:4,shaderName:`FLAT`,vertexSource:l,fragmentSource:c,shaderAdditions:[o(!0),s(!0),a(!0),i(!0)],indexBufferDynamic:!0,vertexBufferLayout:{usage:`DYNAMIC_DRAW`,layout:[{name:`inPosition`,size:2},{name:`inTint`,size:4,type:`UNSIGNED_BYTE`,normalized:!0}]}},_generateElementIndices:function(e){return new ArrayBuffer(e*3*2)},setupUniforms:function(e){var t=this.programManager;e.renderer.setProjectionMatrixFromDrawingContext(e),t.setUniform(`uProjectionMatrix`,e.renderer.projectionMatrix.val),this.renderOptions.lighting&&(u.updateLightingUniforms(this.renderOptions.lighting,e,t,1,this._lightVector),t.setUniform(`uResolution`,[e.width,e.height]))},updateRenderOptions:function(e,t){var n=this.nextRenderOptions,r=this.renderOptions,i=!1;e=!!e,t!==r.alphaStrategy&&(n.alphaStrategy=t,i=!0),e!==r.lighting&&(n.lighting=e,i=!0),this._renderOptionsChanged=i},updateShaderConfig:function(){var e=this.programManager,t=this.renderOptions,n=this.nextRenderOptions;if(t.alphaStrategy!==n.alphaStrategy){var r=n.alphaStrategy;t.alphaStrategy=r;var a=e.getAdditionsByTag(`ALPHA_DISCARD`)[0];if(a){var o=r===`keep`,s=r===`dither`,c=typeof r==`number`?r:void 0;e.replaceAddition(a.name,i(o,s,c))}}if(t.lighting!==n.lighting){var l=n.lighting;t.lighting=l;for(var u=e.getAdditionsByTag(`LIGHTING`),d=0;d<u.length;d++){var f=u[d];f.disable=!l}if(l){var p=e.getAddition(`DefineLights`);p&&(p.additions.fragmentDefine=`#define LIGHT_COUNT `+this.manager.renderer.config.maxLights)}}},run:function(e){if(this.instanceCount!==0){this.onRunBegin(e);var t=this.programManager,n=t.getCurrentProgramSuite();if(n){var r=n.program,i=n.vao;this.setupUniforms(e),t.applyUniforms(r);var a=this.indicesPerInstance,o=this.instanceCount,s=this.manager.renderer,c=this.vertexBufferLayout.buffer,l=this.vertexBufferLayout.layout.stride;c.update(this.vertexCount*l),i.bind(),i.indexBuffer.update(o*a*2),s.drawElements(e,this.textures,r,i,o*a,0,this.topology)}this.instanceCount=0,this.vertexCount=0,this.onRunEnd(e)}},batch:function(e,t,n,r,i){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e),this.updateRenderOptions(i,e.alphaStrategy),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());for(var a=0,o=this.instancesPerBatch,s=this.vertexBufferLayout.layout.stride,c=this.verticesPerInstance,l=this.indexBuffer.viewU16,u=l.length,d=this.instanceCount*this.indicesPerInstance,f=this.vertexBufferLayout.buffer,p=f.viewF32,m=f.viewU32,h=s/p.BYTES_PER_ELEMENT,g=this.vertexCount*h,_=this._vertexPasses,v=this._vertexSlots,y=++this._passID,b=this.vertexCount,x=this.instanceCount,S=t.length,C=0;C<S;C++){var w=t[C];if(_[w]!==y){var T=w*2;p[g++]=n[T],p[g++]=n[T+1],m[g++]=r[w],_[w]=y,v[w]=b,b++}l[d++]=v[w],a++,a===c&&(x++,a=0,(x===o||d+c>=u)&&(this.vertexCount=b,this.instanceCount=x,this.run(e),y=++this._passID,b=0,x=0,d=0,g=0))}this.vertexCount=b,this.instanceCount=x}})})),Ot=e(((e,t)=>{var n=x(),r=$e(),i=tt(),a=at(),o=xt(),s=St(),c=Ct(),l=wt(),u=Dt(),d=function(e,t,n,r,i,a){for(var o=0,s=0;s<32;s+=8){var c=(e>>>s&255)*(1-i)+(t>>>s&255)*i,l=(n>>>s&255)*(1-i)+(r>>>s&255)*i;o|=(Math.round(c+(l-c)*a)&255)<<s}return o>>>0},f=29,p=256,m=16,h=256,g=function(e,t,n,r,i){for(var a=n.length-1,o=0,s=t*p*4,c=0;c<p;c++){for(var l=c/(p-1);o<a&&n[o+1]<=l;)o++;var u=r[o],d=i[o],f=u,m=d,h=0;o<a&&l>=n[o]&&(f=r[o+1],m=i[o+1],h=(l-n[o])/(n[o+1]-n[o]));var g=u>>16&255,_=u>>8&255,v=u&255;e[s++]=Math.round(g+((f>>16&255)-g)*h),e[s++]=Math.round(_+((f>>8&255)-_)*h),e[s++]=Math.round(v+((f&255)-v)*h),e[s++]=Math.round((d+(m-d)*h)*255)}};t.exports=new n({Extends:u,initialize:function(e,t){u.call(this,e,t);var n=e.renderer.gl,r=n.getShaderPrecisionFormat?n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT):null;this.sdf=!!(r&&r.precision>0),this.triangleNode=e.getNode(`BatchHandlerTriFlat`),this._strokeData=[],this._fragToContext=[1,1,0,0],this.rampTexture=null,this._rampData=null,this._rampHeight=0,this._rampRows={},this._rampKeys=[],this._rampUsed=[],this._rampTick=0,this._rampDirty=!1,this.renderOptions.gradient=!1,this.nextRenderOptions.gradient=!1},defaultConfig:{name:`BatchHandlerShape`,verticesPerInstance:3,indicesPerInstance:3,topology:4,shaderName:`SHAPE`,vertexSource:l,fragmentSource:c,shaderAdditions:[a(!0),o(!0),i(!0),r(!0),s(!0)],indexBufferDynamic:!0,vertexBufferLayout:{usage:`DYNAMIC_DRAW`,layout:[{name:`inPosition`,size:4},{name:`inLocal`,size:4},{name:`inShape`,size:4},{name:`inRadii`,size:4},{name:`inTint`,size:4,type:`UNSIGNED_BYTE`,normalized:!0},{name:`inLineA`,size:4},{name:`inLineB`,size:4},{name:`inMetric`,size:4}]}},setupUniforms:function(e){u.prototype.setupUniforms.call(this,e);var t=e.state.stencil,n=7680,r=!!t&&t.enabled&&t.writeMask!==0&&(t.op.zpass!==n||t.op.fail!==n||t.op.zfail!==n),i=e.renderer.config.contextCreation.antialias&&e.alphaStrategy===`keep`&&!r;this.programManager.setUniform(`uEdgeSoftness`,i?1:.001);var a=e.renderer.projectionMatrix.val,o=this._fragToContext;o[0]=2/(e.width*a[0]),o[1]=2/(e.height*a[5]),o[2]=(-1-a[12])/a[0],o[3]=(-1-a[13])/a[5],this.programManager.setUniform(`uFragToContext`,o),this.renderOptions.gradient&&(this.programManager.setUniform(`uRampSampler`,0),this.programManager.setUniform(`uRampRows`,this._rampHeight))},updateRenderOptions:function(e,t,n){u.prototype.updateRenderOptions.call(this,e,t),n&&!this.renderOptions.gradient&&(this.nextRenderOptions.gradient=!0,this._renderOptionsChanged=!0)},updateShaderConfig:function(){if(u.prototype.updateShaderConfig.call(this),this.nextRenderOptions.gradient&&!this.renderOptions.gradient){this.renderOptions.gradient=!0;var e=this.programManager.getAddition(`ShapeGradient`);e&&(e.disable=!1)}},run:function(e){if(this._rampDirty&&this.instanceCount>0){var t=this.rampTexture;t.update(this._rampData,p,this._rampHeight,!1,t.wrapS,t.wrapT,t.minFilter,t.magFilter,t.format),this._rampDirty=!1}u.prototype.run.call(this,e)},getGradientRow:function(e,t){var n=this._rampRows,r=this._rampKeys,i=this._rampUsed,a=t.key,o=n[a];if(o===void 0){if(o=r.length,!this.rampTexture){var s=this.manager.renderer,c=s.gl;this._rampHeight=m,this._rampData=new Uint8Array(p*m*4),this.rampTexture=s.createTexture2D(0,c.LINEAR,c.LINEAR,c.CLAMP_TO_EDGE,c.CLAMP_TO_EDGE,c.RGBA,this._rampData,p,m,!1,!1,!1),this.textures=[this.rampTexture]}else if(o===this._rampHeight){if(this.run(e),o<h){var l=new Uint8Array(p*o*2*4);l.set(this._rampData),this._rampData=l,this._rampHeight=o*2}else{o=0;for(var u=1;u<i.length;u++)i[u]<i[o]&&(o=u);delete n[r[o]]}}g(this._rampData,o,t.offsets,t.colors,t.alphas),n[a]=o,r[o]=a,this._rampDirty=!0}return i[o]=++this._rampTick,o},batchGradient:function(e,t,n,r,i,a,o,s){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e),this.updateRenderOptions(s,e.alphaStrategy,!0),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());for(var c=0,l=this.instancesPerBatch,u=this.verticesPerInstance,d=this.indexBuffer.viewU16,p=d.length,m=this.instanceCount*this.indicesPerInstance,h=this.vertexBufferLayout.buffer,g=h.viewF32,_=h.viewU32,v=this.vertexCount*f,y=this._vertexPasses,b=this._vertexSlots,x=++this._passID,S=this.vertexCount,C=this.instanceCount,w=t.length,T=8+a*16,E=0;E<w;E++){var D=t[E];if(y[D]!==x){var O=D*2;g[v]=n[O],g[v+1]=n[O+1],g[v+2]=r[O],g[v+3]=r[O+1],g[v+11]=T,_[v+16]=o,g[v+28]=i,v+=f,y[D]=x,b[D]=S,S++}d[m++]=b[D],c++,c===u&&(C++,c=0,(C===l||m+u>=p)&&(this.vertexCount=S,this.instanceCount=C,this.run(e),x=++this._passID,S=0,C=0,m=0,v=0))}this.vertexCount=S,this.instanceCount=C},batch:function(e,t,n,r,i){if(this.instanceCount===0)this.triangleNode.batch(e,t,n,r,i);else{this.updateRenderOptions(i,e.alphaStrategy),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());for(var a=0,o=this.instancesPerBatch,s=this.vertexBufferLayout.layout.stride,c=this.verticesPerInstance,l=this.indexBuffer.viewU16,u=l.length,d=this.instanceCount*this.indicesPerInstance,f=this.vertexBufferLayout.buffer,p=f.viewF32,m=f.viewU32,h=s/p.BYTES_PER_ELEMENT,g=this.vertexCount*h,_=this._vertexPasses,v=this._vertexSlots,y=++this._passID,b=this.vertexCount,x=this.instanceCount,S=t.length,C=0;C<S;C++){var w=t[C];if(_[w]!==y){var T=w*2;p[g]=n[T],p[g+1]=n[T+1],p[g+11]=0,m[g+16]=r[w],g+=h,_[w]=y,v[w]=b,b++}l[d++]=v[w],a++,a===c&&(x++,a=0,(x===o||d+c>=u)&&(this.vertexCount=b,this.instanceCount=x,this.run(e),y=++this._passID,b=0,x=0,d=0,g=0))}this.vertexCount=b,this.instanceCount=x}},batchShape:function(e,t,n,r,i,a,o,s,c,l,u,d,p,m,h,g,_,v,y,b,x){v===void 0&&(v=1,y=0);var S=t.matrix,C=S[0],w=S[1],T=S[2],E=S[3],D=C*v+T*y,O=w*v+E*y,k=T*v-C*y,A=E*v-w*y,j=Math.abs(D*A-O*k),M=Math.sqrt(k*k+A*A)/j,N=Math.sqrt(D*D+O*O)/j;if(j>0&&M<1/0&&N<1/0){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e),this.updateRenderOptions(_,e.alphaStrategy,!!x),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());var P=this.instanceCount;if((P+2>this.instancesPerBatch||(P+2)*this.indicesPerInstance>=this.indexBuffer.viewU16.length)&&(this.run(e),P=0),n<3){var F=Math.min(a,o);c>F&&(c=F),l>F&&(l=F),u>F&&(u=F),d>F&&(d=F)}var I=C*r+T*i+S[4],L=w*r+E*i+S[5],R=a+s+M,z=o+s+N;b&&(M*=.001,N*=.001);for(var B=this.vertexBufferLayout.buffer,V=B.viewF32,ee=B.viewU32,H=this.vertexCount,U=H*f,W=0;W<4;W++){var G=W<2?-R:R,te=W===0||W===3?-z:z;if(V[U]=I+D*G+k*te,V[U+1]=L+O*G+A*te,V[U+4]=G,V[U+5]=te,V[U+6]=M,V[U+7]=N,V[U+8]=a,V[U+9]=o,V[U+10]=s,V[U+12]=c,V[U+13]=l,V[U+14]=u,V[U+15]=d,x){var K=r+v*G-y*te,q=i+y*G+v*te;V[U+2]=x[0]*K+x[2]*q+x[4],V[U+3]=x[1]*K+x[3]*q+x[5],V[U+11]=n+8+x[7]*16,ee[U+16]=p,V[U+28]=x[6]}else V[U+11]=n,ee[U+16]=W===0?p:W===1?h:W===2?g:m;U+=f}var ne=this.indexBuffer.viewU16,re=P*this.indicesPerInstance;ne[re]=H,ne[re+1]=H+1,ne[re+2]=H+2,ne[re+3]=H+2,ne[re+4]=H+3,ne[re+5]=H,this.vertexCount=H+4,this.instanceCount=P+2,(this.instanceCount>=this.instancesPerBatch||re+6+this.verticesPerInstance>=ne.length)&&this.run(e)}},batchStroke:function(e,t,n,r,i,a,o,s,c,l,u,p,m,h){if(i&&r<3&&(i=!1),!(r<2||!(a>0))){var g=t.matrix,_=g[0],v=g[1],y=g[2],b=g[3],x=g[4],S=g[5],C=_*b-v*y,w=Math.abs(C);if(w>0&&w<1/0){var T=w*w,E=(b*b+v*v)/T,D=-(y*b+_*v)/T,O=(y*y+_*_)/T,k=i?r:r-1,A=!!h||s===c&&s===l&&s===u,j=this._strokeData,M,N,P,F,I,L,R,z,B=1/0,V=1/0,ee=-1/0,H=-1/0;for(M=0;M<r;M++)N=M*9,F=n[M*2],I=n[M*2+1],j[N]=_*F+y*I+x,j[N+1]=v*F+b*I+S,M<k&&(P=(M+1)%r*2,L=n[P]-F,R=n[P+1]-I,z=Math.sqrt(L*L+R*R),j[N+2]=L/z,j[N+3]=R/z,j[N+4]=z),A||(F<B&&(B=F),F>ee&&(ee=F),I<V&&(V=I),I>H&&(H=I));var U=ee-B,W=H-V;for(M=0;M<r;M++)if(N=M*9,A||(j[N+8]=d(s,c,l,u,U>0?(n[M*2]-B)/U:0,W>0?(n[M*2+1]-V)/W:0)),!i&&(M===0||M===r-1))j[N+5]=1,j[N+6]=0,j[N+7]=0;else{P=(M===0?r-1:M-1)*9;var G=j[P+2]*j[N+2]+j[P+3]*j[N+3],te=j[P+2]*j[N+3]-j[P+3]*j[N+2],K=Math.sqrt(Math.max(0,(1+G)/2)),q=Math.sqrt(Math.max(0,(1-G)/2));j[N+5]=K,j[N+6]=te<0?-q:q,j[N+7]=o<=0?3:K*o>=1?1:2}this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e),this.updateRenderOptions(p,e.alphaStrategy,!!h),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());var ne=h?13+h[7]*16:5,re=this.instancesPerBatch,ie=this.indicesPerInstance,ae=this.verticesPerInstance,oe=this.indexBuffer.viewU16,se=oe.length,ce=this.vertexBufferLayout.buffer,J=ce.viewF32,le=ce.viewU32,ue=m?.001:1;for(M=0;M<k;M++){var Y=M*9,X=(M+1)%r*9,de=(M===0?r-1:M-1)*9,fe=(M+2)%r*9,Z=j[Y+2],pe=j[Y+3],me=j[Y+4]/2,he=_*Z+y*pe,ge=v*Z+b*pe,_e=y*Z-_*pe,ve=b*Z-v*pe,ye=Math.sqrt(_e*_e+ve*ve)/w,be=Math.sqrt(he*he+ge*ge)/w,xe=j[Y+7],Se=j[X+7],Ce=0,we=0;xe===1?Ce=a*Math.abs(j[Y+6])/j[Y+5]:xe===2?Ce=a*2*Math.abs(j[Y+6])*j[Y+5]:xe===3&&(Ce=a*Math.abs(j[Y+6])),Se===1?we=a*Math.abs(j[X+6])/j[X+5]:Se===2?we=a*2*Math.abs(j[X+6])*j[X+5]:Se===3&&(we=a*Math.abs(j[X+6]));var Te=-(me+Ce+ye),Ee=me+we+ye,De=a+be,Oe=(j[Y]+j[X])/2,ke=(j[Y+1]+j[X+1])/2;if(h){P=(M+1)%r*2;var Ae=(n[M*2]+n[P])/2,je=(n[M*2+1]+n[P+1])/2}(this.instanceCount+2>re||(this.instanceCount+2)*ie>=se)&&this.run(e);var Me=this.vertexCount,Ne=this.instanceCount;N=Me*f;for(var Pe=0;Pe<4;Pe++){var Fe=Pe<2?Te:Ee,Ie=Pe===0||Pe===3?-De:De;if(J[N]=Oe+he*Fe+_e*Ie,J[N+1]=ke+ge*Fe+ve*Ie,J[N+4]=Fe,J[N+5]=Ie,J[N+6]=ye*ue,J[N+7]=be*ue,J[N+8]=me,J[N+9]=a,J[N+10]=xe+Se*4,J[N+11]=ne,J[N+12]=j[Y+5],J[N+13]=j[Y+6],J[N+14]=j[X+5],J[N+15]=j[X+6],le[N+16]=A?s:Pe<2?j[Y+8]:j[X+8],J[N+17]=j[de],J[N+18]=j[de+1],J[N+19]=j[Y],J[N+20]=j[Y+1],J[N+21]=j[X],J[N+22]=j[X+1],J[N+23]=j[fe],J[N+24]=j[fe+1],J[N+25]=E,J[N+26]=D,J[N+27]=O,h){var Le=Ae+Z*Fe-pe*Ie,Re=je+pe*Fe+Z*Ie;J[N+2]=h[0]*Le+h[2]*Re+h[4],J[N+3]=h[1]*Le+h[3]*Re+h[5],J[N+28]=h[6]}N+=f}var ze=Ne*ie;oe[ze]=Me,oe[ze+1]=Me+1,oe[ze+2]=Me+2,oe[ze+3]=Me+2,oe[ze+4]=Me+3,oe[ze+5]=Me,this.vertexCount=Me+4,this.instanceCount=Ne+2,(this.instanceCount>=re||ze+6+ae>=se)&&this.run(e)}}}}})})),kt=e(((e,t)=>{var n=x(),r=Xe(),i=Ze(),a=$e(),o=rt(),s=ot(),c=lt(),l=dt(),u=vt(),d=pt(),f=Z(),p=yt(),m=f.getTintAppendFloatAlpha;t.exports=new n({Extends:p,initialize:function(e,t){p.call(this,e,t),this.renderOptions.multiTexturing=!0},defaultConfig:{name:`BatchHandlerStrip`,verticesPerInstance:2,indicesPerInstance:2,shaderName:`STRIP`,vertexSource:i,fragmentSource:r,shaderAdditions:[c(),l(!0),u(!0),s(1),d(),o(),a(!0)],vertexBufferLayout:{usage:`DYNAMIC_DRAW`,layout:[{name:`inPosition`,size:2},{name:`inTexCoord`,size:2},{name:`inTexDatum`},{name:`inTintEffect`,size:4,type:`UNSIGNED_BYTE`,normalized:!0},{name:`inTint`,size:4,type:`UNSIGNED_BYTE`,normalized:!0}]}},_generateElementIndices:function(e){for(var t=new ArrayBuffer(e*2*2),n=new Uint16Array(t),r=n.length,i=0;i<r;i++)n[i]=i;return t},batchStrip:function(e,t,n,r,i,a,o,s,c,l,u,d){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e);var f=i.length/(2*this.verticesPerInstance);if(f>this.instancesPerBatch)throw Error(`BatchHandlerStrip: Vertex count exceeds maximum per batch (`+this.maxVerticesPerBatch+`)`);this.instanceCount+f>this.instancesPerBatch&&this.run(e),u.alphaStrategy=e.alphaStrategy,this.updateRenderOptions(u),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());var p=this.batchTextures(r),h=this.instanceCount*this.floatsPerInstance,g=this.vertexBufferLayout.buffer,_=g.viewF32,v=g.viewU32,y=!1;if(this.instanceCount>0){var b=1+this.floatsPerInstance/this.verticesPerInstance;_[h++]=_[h-b],_[h++]=_[h-b],_[h++]=_[h-b],_[h++]=_[h-b],_[h++]=_[h-b],_[h++]=_[h-b],v[h++]=v[h-b],y=!0}var x;d&&(x=[]);for(var S=n.a,C=n.b,w=n.c,T=n.d,E=n.e,D=n.f,O=l<<24,k=i.length,A=0;A<k;A+=2){var j=i[A],M=i[A+1],N=j*S+M*w+E,P=j*C+M*T+D;_[h++]=N,_[h++]=P,_[h++]=a[A],_[h++]=a[A+1],_[h++]=p,v[h++]=O,v[h++]=m(o[A/2],s[A/2]*c),y?(A-=2,this.instanceCount++,this.currentBatchEntry.count++,y=!1):x&&x.push(N,P),A%4==2&&(this.instanceCount++,this.currentBatchEntry.count++)}d&&d.call(t,t,k,x)}})})),At=e(((e,t)=>{t.exports=function(e){return{name:`OutFrame`,additions:{vertexHeader:`attribute vec4 inFrame;`,vertexProcess:`outFrame = inFrame;`,outVariables:`varying vec4 outFrame;`},disable:!!e}}})),jt=e(((e,t)=>{t.exports=`vec2 clampTexCoordWithinFrame (vec2 texCoord)
{
    vec2 texRes = getTexRes();
    vec4 frameTexel = outFrame * texRes.xyxy;
    vec2 frameMin = frameTexel.xy + vec2(0.5, 0.5);
    vec2 frameMax = frameTexel.xy + frameTexel.zw - vec2(0.5, 0.5);
    return clamp(texCoord, frameMin / texRes, frameMax / texRes);
}`})),Mt=e(((e,t)=>{var n=jt();t.exports=function(e){return{name:`TexCoordFrameClamp`,additions:{fragmentHeader:n,texCoord:`texCoord = clampTexCoordWithinFrame(texCoord);`},disable:!!e}}})),Nt=e(((e,t)=>{t.exports=function(e){return{name:`TexCoordFrameWrap`,additions:{texCoord:`// Wrap texture coordinate into the UV space of the texture frame.
texCoord = mod(texCoord, 1.0) * outFrame.zw + outFrame.xy;`},disable:!!e}}})),Pt=e(((e,t)=>{var n=x(),r=Xe(),i=Ze(),a=$e(),o=tt(),s=rt(),c=at(),l=ot(),u=ct(),d=lt(),f=dt(),p=pt(),m=At(),h=ht(),g=gt(),_=vt(),v=Mt(),y=Nt(),b=Z(),S=yt(),C=b.getTintAppendFloatAlpha;t.exports=new n({Extends:S,initialize:function(e,t){S.call(this,e,t)},defaultConfig:{name:`BatchHandlerTileSprite`,verticesPerInstance:4,indicesPerInstance:6,shaderName:`TILESPRITE`,vertexSource:i,fragmentSource:r,shaderAdditions:[m(),d(),f(!0),y(!0),v(!0),_(!0),l(1),p(),s(),c(!0),g(!0),h(!0),u(!0),o(!0),a(!0)],vertexBufferLayout:{usage:`DYNAMIC_DRAW`,layout:[{name:`inPosition`,size:2},{name:`inTexCoord`,size:2},{name:`inFrame`,size:4},{name:`inTexDatum`},{name:`inTintEffect`,size:4,type:`UNSIGNED_BYTE`,normalized:!0},{name:`inTint`,size:4,type:`UNSIGNED_BYTE`,normalized:!0}]}},updateRenderOptions:function(e){S.prototype.updateRenderOptions.call(this,e);var t=this.renderOptions,n=this.nextRenderOptions,r=this._renderOptionsChanged;n.clampFrame=!!e.clampFrame,n.clampFrame!==t.clampFrame&&(r=!0),n.wrapFrame=!!e.wrapFrame,n.wrapFrame!==t.wrapFrame&&(r=!0),n.texRes=n.clampFrame||n.texRes,n.texRes!==t.texRes&&(r=!0),r&&(this._renderOptionsChanged=!0)},updateShaderConfig:function(){S.prototype.updateShaderConfig.call(this);var e=this.programManager,t=this.renderOptions,n=this.nextRenderOptions;if(n.clampFrame!==t.clampFrame){t.clampFrame=n.clampFrame;var r=e.getAddition(`TexCoordFrameClamp`);r.disable=!n.clampFrame}if(n.wrapFrame!==t.wrapFrame){var i=n.wrapFrame;t.wrapFrame=i;var a=e.getAddition(`TexCoordFrameWrap`);a.disable=!i}},batch:function(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,w,T,E,D,O,k,A,j,M){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e),y.alphaStrategy=e.alphaStrategy,this.updateRenderOptions(y),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig());var N=this.batchTextures(t,y);k===void 0?(k=m<<24,A=k,j=k,M=k):(k=C(k,m/255),A=C(A,m/255),j=C(j,m/255),M=C(M,m/255));var P=this.instanceCount*this.floatsPerInstance,F=this.vertexBufferLayout.buffer,I=F.viewF32,L=F.viewU32;I[P++]=i,I[P++]=a,I[P++]=S,I[P++]=w,I[P++]=u,I[P++]=d,I[P++]=f,I[P++]=p,I[P++]=N,L[P++]=A,L[P++]=g,I[P++]=n,I[P++]=r,I[P++]=b,I[P++]=x,I[P++]=u,I[P++]=d,I[P++]=f,I[P++]=p,I[P++]=N,L[P++]=k,L[P++]=h,I[P++]=c,I[P++]=l,I[P++]=D,I[P++]=O,I[P++]=u,I[P++]=d,I[P++]=f,I[P++]=p,I[P++]=N,L[P++]=M,L[P++]=v,I[P++]=o,I[P++]=s,I[P++]=T,I[P++]=E,I[P++]=u,I[P++]=d,I[P++]=f,I[P++]=p,I[P++]=N,L[P++]=j,L[P++]=_,this.instanceCount++,this.currentBatchEntry.count++,this.instanceCount===this.instancesPerBatch&&this.run(e)}})})),Ft=e(((e,t)=>{var n=F(),r=x(),i=Z(),a=yt(),o=i.getTintAppendFloatAlpha;t.exports=new r({Extends:a,initialize:function(e,t){a.call(this,e,t),this._tempPoint=new n},defaultConfig:Object.assign({},a.prototype.defaultConfig,{name:`BatchHandlerTri`,verticesPerInstance:3,indicesPerInstance:3,topology:4}),_generateElementIndices:function(e){for(var t=new ArrayBuffer(e*3*2),n=new Uint16Array(t),r=n.length,i=0;i<r;i++)n[i]=i;return t},batchTriangles:function(e,t,n,r,i,a,s){this.instanceCount===0&&this.manager.setCurrentBatchNode(this,e),s.alphaStrategy=e.alphaStrategy,this.updateRenderOptions(s),this._renderOptionsChanged&&(this.run(e),this.updateShaderConfig()),r.setupMatrix(e,t,n);for(var c=4,l=this._tempPoint,u=t.flipV,d=t.tintMode,f=o(t.tint,t.alpha),p=o(t.tint2,d/255),m=t.texture.source,h=this.floatsPerInstance,g=this.instancesPerBatch,_=this.vertexBufferLayout.buffer,v=_.viewF32,y=_.viewU32,b=a.length/4|0,x=0;x<b;x++){var S=x*4,C=a[S],w=a[S+1],T=a[S+2],E=m[a[S+3]].glTexture,D=this.batchTextures(E,s),O=this.instanceCount*h,k=C*c;l.set(i[k],i[k+1]),r.transformVertex(l);var A=i[k+3];v[O++]=l.x,v[O++]=l.y,v[O++]=i[k+2],v[O++]=u?1-A:A,v[O++]=D,y[O++]=p,y[O++]=f;var j=w*c;l.set(i[j],i[j+1]),r.transformVertex(l);var M=i[j+3];v[O++]=l.x,v[O++]=l.y,v[O++]=i[j+2],v[O++]=u?1-M:M,v[O++]=D,y[O++]=p,y[O++]=f;var N=T*c;l.set(i[N],i[N+1]),r.transformVertex(l);var P=i[N+3];v[O++]=l.x,v[O++]=l.y,v[O++]=i[N+2],v[O++]=u?1-P:P,v[O++]=D,y[O++]=p,y[O++]=f,this.instanceCount++,this.currentBatchEntry.count++,this.instanceCount===g&&this.run(e)}}})})),It=e(((e,t)=>{var n=d(),r=p(),i=A(),a=H(),o=L(),s=x(),c=Z(),l=Q();function u(e){return c.getTintAppendFloatAlpha(0xffffff,e)}t.exports=new s({Extends:l,initialize:function(e){l.call(this,`Camera`,e),this.batchHandlerQuadSingleNode=e.getNode(`BatchHandlerQuadSingle`),this.fillCameraNode=e.getNode(`FillCamera`),this.listCompositorNode=e.getNode(`ListCompositor`),this._parentTransformMatrix=new i},run:function(e,t,i,s,c,l){this.onRunBegin(e),i.emit(n.PRE_RENDER,i);var d,f=e.renderer.drawingContextPool,p=this.manager,m=i.alpha,h=i.filters.internal.getActive(),g=i.filters.external.getActive(),_=c||i.forceComposite||h.length||g.length||m<1;s?i.matrixExternal.multiply(s,s):s=this._parentTransformMatrix.copyFrom(i.matrixExternal);var v=s.decomposeMatrix(),y=o(v.translateX,0)&&o(v.translateY,0)&&o(v.rotation,0)&&o(v.scaleX,1)&&o(v.scaleY,1),b=i.x,x=i.y,S=i.width,C=i.height,w=e.getClone();w.setCamera(i),_?(d=f.get(S,C),d.setCamera(i),d.setScissorBox(0,0,S,C)):(d=w,d.setScissorBox(b,x,S,C)),d.use();var T=this.fillCameraNode;if(i.backgroundColor.alphaGL>0){var E=i.backgroundColor,D=r(E.red,E.green,E.blue,E.alpha);T.run(d,D,_)}this.listCompositorNode.run(d,t,null,l);var O=i.flashEffect;O.postRenderWebGL()&&(D=r(O.red,O.green,O.blue,O.alpha*255),T.run(d,D,_));var k=i.fadeEffect;if(k.postRenderWebGL()&&(D=r(k.red,k.green,k.blue,k.alpha*255),T.run(d,D,_)),p.finishBatch(),_){var A,j,M,N,P,F={alphaStrategy:w.alphaStrategy,smoothPixelArt:p.renderer.game.config.smoothPixelArt},I=new a(0,0,d.width,d.height);for(A=0;A<h.length;A++)j=h[A],N=p.getNode(j.renderNode),d=N.run(j,d),M=j.getPaddingCeil(),I.setTo(I.x+M.x,I.y+M.y,I.width+M.width,I.height+M.height);var L=d,R=g.length>0,z=!R,B=new a(0,0,w.width,w.height);if(R){for(A=g.length-1;A>=0;A--)j=g[A],j.active&&(M=j.getPaddingCeil(),B.setTo(B.x+M.x,B.y+M.y,B.width+M.width,B.height+M.height));z=B.width!==d.width||B.height!==d.height||!y,z&&(d=f.get(B.width,B.height),d.setScissorBox(0,0,B.width,B.height),d.setCamera(w.camera),d.use())}else d=w;if(z){var V=B.x,ee=B.y,H;s.setQuad(I.x,I.y,I.x+I.width,I.y+I.height),H=s.quad,P=R?0xffffffff:u(m),i.roundPixels&&(H[0]=Math.round(H[0]),H[1]=Math.round(H[1]),H[2]=Math.round(H[2]),H[3]=Math.round(H[3]),H[4]=Math.round(H[4]),H[5]=Math.round(H[5]),H[6]=Math.round(H[6]),H[7]=Math.round(H[7])),this.batchHandlerQuadSingleNode.batch(d,L.texture,H[0]-V,H[1]-ee,H[2]-V,H[3]-ee,H[6]-V,H[7]-ee,H[4]-V,H[5]-ee,0,1,1,-1,!1,P,P,P,P,F)}if(L!==d&&L.release(),R){var U=!1;for(L=null,M=new a,A=0;A<g.length;A++)j=g[A],j.allowBaseDraw&&d.width===w.width&&d.height===w.height&&A===g.length-1&&m===1&&(U=!0,L=w),N=p.getNode(j.renderNode),d=N.run(j,d,L,M),M=j.currentPadding,M.x=-M.x,M.y=-M.y,M.width=-M.width,M.height=-M.height;if(!U){P=u(m);var W=-M.x,G=-M.y,te=d.width+M.right,K=d.height+M.bottom;this.batchHandlerQuadSingleNode.batch(w,d.texture,W,K,W,G,te,K,te,G,0,0,1,1,!1,P,P,P,P,F),d.release()}}}i.dirty=!1,i.emit(n.POST_RENDER,i),this.onRunEnd(e)}})})),Lt=e(((e,t)=>{var n=x(),r=Q();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`DrawLine`,e)},run:function(e,t,n,r,i,a,o,s,c,l){this.onRunBegin(e);var u=i-n,d=a-r,f=Math.sqrt(u*u+d*d),p=o*(a-r)/f,m=o*(n-i)/f,h=s*(a-r)/f,g=s*(n-i)/f,_=i-h,v=a-g,y=n-p,b=r-m,x=i+h,S=a+g,C=n+p,w=r+m;l===void 0&&(l=c.length),t?(c[l+0]=t.getX(C,w),c[l+1]=t.getY(C,w),c[l+2]=t.getX(y,b),c[l+3]=t.getY(y,b),c[l+4]=t.getX(_,v),c[l+5]=t.getY(_,v),c[l+6]=t.getX(x,S),c[l+7]=t.getY(x,S)):(c[l+0]=C,c[l+1]=w,c[l+2]=y,c[l+3]=b,c[l+4]=_,c[l+5]=v,c[l+6]=x,c[l+7]=S),this.onRunEnd(e)}})})),Rt=e(((e,t)=>{var n=d(),r=K(),i=x(),a=X(),o=Q();t.exports=new i({Extends:o,initialize:function(e){o.call(this,`DynamicTextureHandler`,e),this.fillRectNode=this.manager.getNode(`FillRect`)},run:function(e){var t=e.drawingContext,i=t.camera,o=t.renderer,s=e.manager;this.onRunBegin(t),i.emit(n.PRE_RENDER,i);var c=t.framebuffer.renderTexture;if(c)for(var l=o.glTextureUnits,u=l.units,d=0;d<u.length;d++)u[d]===c&&l.bind(null,d);t.setScissorBox(0,0,i.width,i.height),t.use();for(var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E=e.commandBuffer,D=E.length,O=!1,k=null,A=!1,j=t,M=o.gl,N=0;N<D;N++)switch(E[N]){case r.CLEAR:w=E[++N],T=E[++N],C=E[++N],h=E[++N];var P=j.getClone();P.setScissorEnable(!0),P.setScissorBox(w,T,C,h),P.use(),P.clear(M.COLOR_BUFFER_BIT|M.DEPTH_BUFFER_BIT|M.STENCIL_BUFFER_BIT),P.release();break;case r.FILL:var F=E[++N];w=E[++N],T=E[++N],C=E[++N],h=E[++N],this.fillRectNode.run(j,null,null,w,T,C,h,F,F,F,F,!1);break;case r.STAMP:g=E[++N],m=E[++N],w=E[++N],T=E[++N],f=E[++N],S=E[++N],y=E[++N],b=E[++N],x=E[++N],_=E[++N],v=E[++N],p=E[++N];var I=s.resetStamp(f,S);I.setPosition(w,T).setRotation(y).setTexture(g,m).setOrigin(_,v).setScale(b,x).setBlendMode(p),j=this._draw(o,I,j,t,k);break;case r.REPEAT:g=E[++N],m=E[++N],w=E[++N],T=E[++N],f=E[++N],S=E[++N],y=E[++N],b=E[++N],x=E[++N],_=E[++N],v=E[++N],p=E[++N],C=E[++N],h=E[++N];var L=E[++N],R=E[++N],z=E[++N],B=E[++N],V=E[++N],ee=s.resetTileSprite(f,S);ee.setPosition(w,T).setRotation(y).setTexture(g,m).setSize(C,h).setOrigin(_,v).setScale(b,x).setBlendMode(p).setTilePosition(L,R).setTileRotation(z).setTileScale(B,V),j=this._draw(o,ee,j,t,k);break;case r.DRAW:var H=E[++N];if(w=E[++N],T=E[++N],w!==void 0){var U=H.x;H.x+=w}if(T!==void 0){var W=H.y;H.y+=T}j=this._draw(o,H,j,t,k),w!==void 0&&(H.x=U),T!==void 0&&(H.y=W);break;case r.SET_ERASE:O=E[++N],O?(k||(k=t.getClone(),k.setBlendMode(a.ERASE)),j!==k&&(j.release(),j=k,k.use())):j===k&&(k.release(),j=t,t.use());break;case r.PRESERVE:A=E[++N];break;case r.CALLBACK:(0,E[++N])();break;case r.CAPTURE:H=E[++N];var G=E[++N],te=e.startCapture(H,G),K=j;G.camera&&(K=K.getClone(),K.setCamera(G.camera),K.use()),this._draw(o,H,K,t,k,te.transform),e.finishCapture(H,te),G.camera&&K.release()}A||(E.length=0),j.release(),c.needsMipmapRegeneration=!0,i.emit(n.POST_RENDER,i),this.onRunEnd(t)},_draw:function(e,t,n,r,i,o){if(n!==i&&t.blendMode!==n.blendMode&&t.blendMode!==a.SKIP_CHECK){n.release();var s=t.blendMode;s===r.blendMode?n=r:(n=r.getClone(),n.setBlendMode(s)),n.use()}return t.renderWebGLStep(e,t,n,o),n}})})),zt=e(((e,t)=>{var n=x(),r=Q();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FillCamera`,e),this.fillRectNode=this.manager.getNode(`FillRect`)},run:function(e,t,n){this.onRunBegin(e);var r=e.camera,i=n?0:r.x,a=n?0:r.y,o=r.width,s=r.height;this.fillRectNode.run(e,null,null,i,a,o,s,t,t,t,t),this.onRunEnd(e)}})})),Bt=e(((e,t)=>{var n=U(),r=x(),i=Q(),a=function(e,t,n,r,i,a){for(var o=0,s=0;s<32;s+=8){var c=(e>>>s&255)*(1-i)+(t>>>s&255)*i,l=(n>>>s&255)*(1-i)+(r>>>s&255)*i;o|=(Math.round(c+(l-c)*a)&255)<<s}return o>>>0};t.exports=new r({Extends:i,initialize:function(e){i.call(this,`FillPath`,e),this._vertices=[],this._colors=[],this._coords=[]},run:function(e,t,r,i,o,s,c,l,u,d,f,p){if(this.onRunBegin(e),l===void 0&&(l=0),f||p)this.runCached(e,t,r,i,o,s,c,l,u,d,f||{},p),this.onRunEnd(e);else{var m=i.length,h,g,_,v,y,b,x=0,S=0,C=[],w=[],T=0,E=o===s&&o===c&&(d===void 0||o===d),D=!E&&d!==void 0,O=D?[]:null,k=1/0,A=1/0,j=-1/0,M=-1/0;for(g=0;g<m;g++)_=i[g],D&&(_.x<k&&(k=_.x),_.x>j&&(j=_.x),_.y<A&&(A=_.y),_.y>M&&(M=_.y)),y=t.getX(_.x,_.y),b=t.getY(_.x,_.y),g>0&&g<m-1&&Math.abs(y-C[x-2])<=l&&Math.abs(b-C[x-1])<=l||(D&&(O[x]=_.x,O[x+1]=_.y),C[x++]=y,C[x++]=b);if(v=n(C),D){var N=j-k,P=M-A;for(h=0;h<C.length;h+=2)w[T++]=a(o,s,c,d,N>0?(O[h]-k)/N:0,P>0?(O[h+1]-A)/P:0);r.batch(e,v,C,w,u)}else if(E){var F=C.length;for(h=0;h<F;h+=2)w[T++]=o;r.batch(e,v,C,w,u)}else{var I=v.length,L=Array(I),R=Array(I*2),z=0;for(h=0;h<I;h+=3){var B=v[h]*2;y=C[B+0],b=C[B+1],R[z++]=y,R[z++]=b,B=v[h+1]*2,y=C[B+0],b=C[B+1],R[z++]=y,R[z++]=b,B=v[h+2]*2,y=C[B+0],b=C[B+1],R[z++]=y,R[z++]=b,w[T++]=o,w[T++]=s,w[T++]=c,L[S++]=h+0,L[S++]=h+1,L[S++]=h+2}r.batch(e,L,R,w,u)}this.onRunEnd(e)}},runCached:function(e,t,r,i,o,s,c,l,u,d,f,p){var m=i.length,h,g,_,v,y=t.getX(0,0),b=t.getY(0,0),x=t.getX(1,0)-y,S=t.getY(1,0)-b,C=t.getX(0,1)-y,w=t.getY(0,1)-b,T=Math.sqrt(Math.max(x*x+S*S,C*C+w*w)),E=f.source,D=f.points;E||(E=[],D=[],f.source=E,f.points=D,f.indexes=null,f.colors=null,f.tints=[0,0,0,0]);var O=f.indexes!==null&&f.detail===l&&E.length===m*2;for(h=0;O&&h<m;h++)g=i[h],O=E[h*2]===g.x&&E[h*2+1]===g.y;var k=0;if(!O||l>0&&T>f.scale*1.01){var A=O?T*2:T,j=0;l>0&&(j=A>0?l/A:1/0);var M=1/0,N=1/0,P=-1/0,F=-1/0;for(E.length=m*2,h=0;h<m;h++)g=i[h],_=g.x,v=g.y,E[h*2]=_,E[h*2+1]=v,_<M&&(M=_),_>P&&(P=_),v<N&&(N=v),v>F&&(F=v),h>0&&h<m-1&&Math.abs(_-D[k-2])<=j&&Math.abs(v-D[k-1])<=j||(D[k++]=_,D[k++]=v);D.length=k,f.indexes=n(D),f.colors=null,f.detail=l,f.scale=A,f.minX=M,f.minY=N,f.width=P-M,f.height=F-N}var I=f.indexes,L=this._vertices;for(k=D.length,h=0;h<k;h+=2)_=D[h],v=D[h+1],L[h]=t.getX(_,v),L[h+1]=t.getY(_,v);if(p){var R=this._coords;for(h=0;h<k;h+=2)_=D[h],v=D[h+1],R[h]=p[0]*_+p[2]*v+p[4],R[h+1]=p[1]*_+p[3]*v+p[5];r.batchGradient(e,I,L,R,p[6],p[7],o,u)}else{var z,B=0;if(o===s&&o===c&&(d===void 0||o===d))for(z=this._colors,h=0;h<k;h+=2)z[B++]=o;else if(d!==void 0){var V=f.tints;if(z=f.colors,!z||V[0]!==o||V[1]!==s||V[2]!==c||V[3]!==d){var ee=f.minX,H=f.minY,U=f.width,W=f.height;for(z||=[],z.length=k/2,h=0;h<k;h+=2)z[B++]=a(o,s,c,d,U>0?(D[h]-ee)/U:0,W>0?(D[h+1]-H)/W:0);V[0]=o,V[1]=s,V[2]=c,V[3]=d,f.colors=z}}else{var G=I.length,te=Array(G),K=Array(G*2);for(z=Array(G),h=0;h<G;h++){var q=I[h]*2;K[h*2]=L[q],K[h*2+1]=L[q+1],te[h]=h}for(h=0;h<G;h+=3)z[h]=o,z[h+1]=s,z[h+2]=c;I=te,L=K}r.batch(e,I,L,z,u)}}})})),Vt=e(((e,t)=>{var n=A(),r=x(),i=Q();t.exports=new r({Extends:i,initialize:function(e){i.call(this,`FillRect`,e),this._batchHandlerDefault=e.getNode(`BatchHandlerTriFlat`),this._identityMatrix=new n,this._indexedTriangles=[0,1,2,2,3,0],this._colors=[0,0,0,0]},run:function(e,t,n,r,i,a,o,s,c,l,u,d){this.onRunBegin(e),t||=this._identityMatrix,n||=this._batchHandlerDefault;var f=t.setQuad(r,i,r+a,i+o),p=this._colors;p[0]=s,p[1]=l,p[2]=u,p[3]=c,n.batch(e,this._indexedTriangles,f,p,d),this.onRunEnd(e)}})})),Ht=e(((e,t)=>{var n=x(),r=Q();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FillTri`,e),this._indexedTriangles=[0,1,2],this._vertices=[0,0,0,0,0,0],this._colors=[0,0,0]},run:function(e,t,n,r,i,a,o,s,c,l,u,d,f){this.onRunBegin(e);var p=this._vertices,m=this._colors;t?(p[0]=t.getX(r,i),p[1]=t.getY(r,i),p[2]=t.getX(a,o),p[3]=t.getY(a,o),p[4]=t.getX(s,c),p[5]=t.getY(s,c)):(p[0]=r,p[1]=i,p[2]=a,p[3]=o,p[4]=s,p[5]=c),m[0]=l,m[1]=u,m[2]=d,n.batch(e,this._indexedTriangles,p,m,f),this.onRunEnd(e)}})})),Ut=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform float amount;
varying vec2 outTexCoord;
#pragma phaserTemplate(fragmentHeader)
vec2 Distort(vec2 p)
{
    float theta  = atan(p.y, p.x);
    float radius = length(p);
    radius = pow(radius, amount);
    p.x = radius * cos(theta);
    p.y = radius * sin(theta);
    return 0.5 * (p + 1.0);
}
void main()
{
    vec2 xy = 2.0 * outTexCoord - 1.0;
    vec2 texCoord = outTexCoord;
    if (length(xy) < 1.0)
    {
        texCoord = Distort(xy);
    }
    gl_FragColor = boundedSampler(uMainSampler, texCoord);
}`})),Wt=e(((e,t)=>{var n=x(),r=$(),i=Ut();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterBarrel`,e,null,i)},setupUniforms:function(e,t){this.programManager.setUniform(`amount`,e.amount)}})})),Gt=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform sampler2D uMainSampler2;
uniform float amount;
uniform vec4 color;
varying vec2 outTexCoord;
vec4 NORMAL (vec4 base, vec4 blend)
{
    return blend + base * (1.0 - blend.a);
}
vec4 ADD (vec4 base, vec4 blend)
{
    return base + blend;
}
vec4 MULTIPLY (vec4 base, vec4 blend)
{
    return base * blend;
}
vec4 SCREEN (vec4 base, vec4 blend)
{
    return 1.0 - (1.0 - base) * (1.0 - blend);
}
float overlayChannel (float base, float blend)
{
    return base < 0.5 ? 2.0 * base * blend : 1.0 - 2.0 * (1.0 - base) * (1.0 - blend);
}
vec4 OVERLAY (vec4 base, vec4 blend)
{
    return vec4(
        overlayChannel(base.r, blend.r),
        overlayChannel(base.g, blend.g),
        overlayChannel(base.b, blend.b),
        overlayChannel(base.a, blend.a)
    );
}
vec4 DARKEN (vec4 base, vec4 blend)
{
    return min(base, blend);
}
vec4 LIGHTEN (vec4 base, vec4 blend)
{
    return max(base, blend);
}
float dodgeChannel (float base, float blend)
{
    return blend == 1.0 ? blend : min(1.0, base / (1.0 - blend));
}
vec4 COLOR_DODGE (vec4 base, vec4 blend)
{
    return vec4(
        dodgeChannel(base.r, blend.r),
        dodgeChannel(base.g, blend.g),
        dodgeChannel(base.b, blend.b),
        dodgeChannel(base.a, blend.a)
    );
}
float burnChannel (float base, float blend)
{
    return blend == 0.0 ? blend : 1.0 - min(1.0, (1.0 - base) / blend);
}
vec4 COLOR_BURN (vec4 base, vec4 blend)
{
    return vec4(
        burnChannel(base.r, blend.r),
        burnChannel(base.g, blend.g),
        burnChannel(base.b, blend.b),
        burnChannel(base.a, blend.a)
    );
}
float hardLightChannel (float base, float blend)
{
    return blend < 0.5 ? 2.0 * base * blend : 1.0 - 2.0 * (1.0 - base) * (1.0 - blend);
}
vec4 HARD_LIGHT (vec4 base, vec4 blend)
{
    return vec4(
        hardLightChannel(base.r, blend.r),
        hardLightChannel(base.g, blend.g),
        hardLightChannel(base.b, blend.b),
        hardLightChannel(base.a, blend.a)
    );
}
float softLightChannel (float base, float blend)
{
    return blend < 0.5 ? (2.0 * base * blend + base * base * (1.0 - 2.0 * blend)) : (sqrt(base) * (2.0 * blend - 1.0) + 2.0 * base * (1.0 - blend));
}
vec4 SOFT_LIGHT (vec4 base, vec4 blend)
{
    return vec4(
        softLightChannel(base.r, blend.r),
        softLightChannel(base.g, blend.g),
        softLightChannel(base.b, blend.b),
        softLightChannel(base.a, blend.a)
    );
}
vec4 DIFFERENCE (vec4 base, vec4 blend)
{
    return abs(base - blend);
}
vec4 EXCLUSION (vec4 base, vec4 blend)
{
    return base + blend - 2.0 * base * blend;
}
vec3 rgbToHsl (vec3 color)
{
    vec3 hsl = vec3(0.0);
    float fmin = min(min(color.r, color.g), color.b);
    float fmax = max(max(color.r, color.g), color.b);
    float delta = fmax - fmin;
    hsl.z = (fmax + fmin) / 2.0;
    if (delta == 0.0)
    {
        hsl.x = 0.0;
        hsl.y = 0.0;
    }
    else
    {
        if (hsl.z < 0.5)
        {
            hsl.y = delta / (fmax + fmin);
        }
        else
        {
            hsl.y = delta / (2.0 - fmax - fmin);
        }
        float deltaR = (((fmax - color.r) / 6.0) + (delta / 2.0)) / delta;
        float deltaG = (((fmax - color.g) / 6.0) + (delta / 2.0)) / delta;
        float deltaB = (((fmax - color.b) / 6.0) + (delta / 2.0)) / delta;
        if (color.r == fmax)
        {
            hsl.x = deltaB - deltaG;
        }
        else if (color.g == fmax)
        {
            hsl.x = (1.0 / 3.0) + deltaR - deltaB;
        }
        else if (color.b == fmax)
        {
            hsl.x = (2.0 / 3.0) + deltaG - deltaR;
        }
        if (hsl.x < 0.0)
        {
            hsl.x += 1.0;
        }
        else if (hsl.x > 1.0)
        {
            hsl.x -= 1.0;
        }
    }
    return hsl;
}
vec3 hslToRgb (vec3 hsl)
{
    float p = hsl.z * (1.0 - hsl.y);
    float q = hsl.z * (1.0 - hsl.y * hsl.x);
    float t = hsl.z * (1.0 - hsl.y * (1.0 - hsl.x));
    if (hsl.x < 1.0 / 6.0)
    {
        return vec3(hsl.z, t, p);
    }
    else if (hsl.x < 0.5)
    {
        return vec3(q, hsl.z, p);
    }
    else if (hsl.x < 2.0 / 3.0)
    {
        return vec3(p, hsl.z, t);
    }
    return vec3(p, q, hsl.z);
}
vec4 HUE (vec4 base, vec4 blend)
{
    vec3 baseHSL = rgbToHsl(base.rgb);
    vec3 blendHSL = rgbToHsl(blend.rgb);
    return vec4(hslToRgb(vec3(blendHSL.x, baseHSL.y, baseHSL.z)), base.a);
}
vec4 SATURATION (vec4 base, vec4 blend)
{
    vec3 baseHSL = rgbToHsl(base.rgb);
    vec3 blendHSL = rgbToHsl(blend.rgb);
    return vec4(hslToRgb(vec3(baseHSL.x, blendHSL.y, baseHSL.z)), base.a);
}
vec4 COLOR (vec4 base, vec4 blend)
{
    vec3 baseHSL = rgbToHsl(base.rgb);
    vec3 blendHSL = rgbToHsl(blend.rgb);
    return vec4(hslToRgb(vec3(blendHSL.x, blendHSL.y, baseHSL.z)), base.a);
}
vec4 LUMINOSITY (vec4 base, vec4 blend)
{
    vec3 baseHSL = rgbToHsl(base.rgb);
    vec3 blendHSL = rgbToHsl(blend.rgb);
    return vec4(hslToRgb(vec3(baseHSL.x, baseHSL.y, blendHSL.z)), base.a);
}
vec4 ERASE (vec4 base, vec4 blend)
{
    return base * (1.0 - blend.a);
}
vec4 SOURCE_IN (vec4 base, vec4 blend)
{
    return blend * base.a;
}
vec4 SOURCE_OUT (vec4 base, vec4 blend)
{
    return blend * (1.0 - base.a);
}
vec4 SOURCE_ATOP (vec4 base, vec4 blend)
{
    return base * (1.0 - blend.a) + blend * base.a;
}
vec4 DESTINATION_OVER (vec4 base, vec4 blend)
{
    return base + blend * (1.0 - base.a);
}
vec4 DESTINATION_IN (vec4 base, vec4 blend)
{
    return base * blend.a;
}
vec4 DESTINATION_OUT (vec4 base, vec4 blend)
{
    return base * (1.0 - blend.a);
}
vec4 DESTINATION_ATOP (vec4 base, vec4 blend)
{
    return base * blend.a + blend * (1.0 - base.a);
}
vec4 LIGHTER (vec4 base, vec4 blend)
{
    return ADD(base, blend);
}
vec4 COPY (vec4 base, vec4 blend)
{
    return blend;
}
vec4 XOR (vec4 base, vec4 blend)
{
    return base * (1.0 - blend.a) + blend * (1.0 - base.a);
}
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec4 base = boundedSampler(uMainSampler, outTexCoord);
    vec4 blend = boundedSampler(uMainSampler2, outTexCoord) * color;
    vec4 blended = BLEND(base, blend);
    gl_FragColor = mix(base, blended, amount);
}`})),Kt=e(((e,t)=>{var n=q(),r=x(),i=X(),a=$(),o=Gt();t.exports=new r({Extends:a,initialize:function(e){this._blendModeMap=new n;var t=this._blendModeMap;Object.entries(i).forEach(function(e){t.set(e[1],e[0])});var r=t.get(i.NORMAL),s=[{name:r,additions:{fragmentHeader:`#define BLEND `+r},tags:[`blendmode`]}];a.call(this,`FilterBlend`,e,null,o,s)},updateShaderConfig:function(e,t){var n=e.blendMode;n===i.SKIP_CHECK&&(n=i.NORMAL);var r=this._blendModeMap.get(n)||this._blendModeMap.get(i.NORMAL),a=this.programManager.getAdditionsByTag(`blendmode`)[0];a.name=r,a.additions.fragmentHeader=`#define BLEND `+r},setupTextures:function(e,t,n){t[1]=e.glTexture},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uMainSampler2`,1),n.setUniform(`amount`,e.amount),n.setUniform(`color`,e.color)}})})),qt=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform vec2 resolution;
uniform vec4 uSizeAndOffset;
varying vec2 outTexCoord;
void main()
{
    vec2 gridCell = floor((outTexCoord * resolution + uSizeAndOffset.zw) / uSizeAndOffset.xy) * uSizeAndOffset.xy - uSizeAndOffset.zw;
    vec2 texCoord = gridCell / resolution;
    gl_FragColor = texture2D(uMainSampler, texCoord);
}`})),Jt=e(((e,t)=>{var n=x(),r=$(),i=qt();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterBlocky`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager,r=Math.max(1,e.size.x),i=Math.max(1,e.size.y);n.setUniform(`resolution`,[t.width,t.height]),n.setUniform(`uSizeAndOffset`,[r,i,e.offset.x,e.offset.y])}})})),Yt=e(((e,t)=>{var n=H(),r=x(),i=Be();t.exports=new r({Extends:i,initialize:function(e){i.call(this,`FilterBlur`,e)},run:function(e,t,r,i){this.onRunBegin(r);var a=e.quality,o=e.steps,s=null;switch(a){case 2:s=this.manager.getNode(`FilterBlurHigh`);break;case 1:s=this.manager.getNode(`FilterBlurMed`);break;default:s=this.manager.getNode(`FilterBlurLow`)}var c={strength:e.strength,color:e.glcolor,x:e.x,y:e.y};i||=e.getPaddingCeil();for(var l=t,u=0;u<o;u++){c.x=e.x,c.y=0,l=s.run(c,l,null,i),u===0&&(i=new n);var d=u===o-1?r:null;c.x=0,c.y=e.y,l=s.run(c,l,d,i)}return r=l,this.onRunEnd(r),r}})})),Xt=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform vec2 resolution;
uniform vec2 offset;
uniform float strength;
uniform vec3 color;
varying vec2 outTexCoord;
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec2 uv = outTexCoord;
    vec4 col = vec4(0.0);
    vec2 off1 = vec2(1.411764705882353) * offset * strength;
    vec2 off2 = vec2(3.2941176470588234) * offset * strength;
    vec2 off3 = vec2(5.176470588235294) * offset * strength;
    col += boundedSampler(uMainSampler, uv) * 0.1964825501511404;
    col += boundedSampler(uMainSampler, uv + (off1 / resolution)) * 0.2969069646728344;
    col += boundedSampler(uMainSampler, uv - (off1 / resolution)) * 0.2969069646728344;
    col += boundedSampler(uMainSampler, uv + (off2 / resolution)) * 0.09447039785044732;
    col += boundedSampler(uMainSampler, uv - (off2 / resolution)) * 0.09447039785044732;
    col += boundedSampler(uMainSampler, uv + (off3 / resolution)) * 0.010381362401148057;
    col += boundedSampler(uMainSampler, uv - (off3 / resolution)) * 0.010381362401148057;
    gl_FragColor = col * vec4(color, 1.0);
}`})),Zt=e(((e,t)=>{var n=x(),r=$(),i=Xt();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterBlurHigh`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`resolution`,[t.width,t.height]),n.setUniform(`strength`,e.strength),n.setUniform(`color`,e.color),n.setUniform(`offset`,[e.x,e.y])}})})),Qt=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform vec2 resolution;
uniform vec2 offset;
uniform float strength;
uniform vec3 color;
varying vec2 outTexCoord;
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec2 uv = outTexCoord;
    vec4 col = vec4(0.0);
    vec2 offset = vec2(1.333) * offset * strength;
    col += boundedSampler(uMainSampler, uv) * 0.29411764705882354;
    col += boundedSampler(uMainSampler, uv + (offset / resolution)) * 0.35294117647058826;
    col += boundedSampler(uMainSampler, uv - (offset / resolution)) * 0.35294117647058826;
    gl_FragColor = col * vec4(color, 1.0);
}`})),$t=e(((e,t)=>{var n=x(),r=$(),i=Qt();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterBlurLow`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`resolution`,[t.width,t.height]),n.setUniform(`strength`,e.strength),n.setUniform(`color`,e.color),n.setUniform(`offset`,[e.x,e.y])}})})),en=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform vec2 resolution;
uniform vec2 offset;
uniform float strength;
uniform vec3 color;
varying vec2 outTexCoord;
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec2 uv = outTexCoord;
    vec4 col = vec4(0.0);
    vec2 off1 = vec2(1.3846153846) * offset * strength;
    vec2 off2 = vec2(3.2307692308) * offset * strength;
    col += boundedSampler(uMainSampler, uv) * 0.2270270270;
    col += boundedSampler(uMainSampler, uv + (off1 / resolution)) * 0.3162162162;
    col += boundedSampler(uMainSampler, uv - (off1 / resolution)) * 0.3162162162;
    col += boundedSampler(uMainSampler, uv + (off2 / resolution)) * 0.0702702703;
    col += boundedSampler(uMainSampler, uv - (off2 / resolution)) * 0.0702702703;
    gl_FragColor = col * vec4(color, 1.0);
}`})),tn=e(((e,t)=>{var n=x(),r=$(),i=en();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterBlurMed`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`resolution`,[t.width,t.height]),n.setUniform(`strength`,e.strength),n.setUniform(`color`,e.color),n.setUniform(`offset`,[e.x,e.y])}})})),nn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
#define ITERATIONS 100.0
#define ONEOVER_ITR 1.0 / ITERATIONS
#define PI 3.141596
#define GOLDEN_ANGLE 2.39996323
uniform sampler2D uMainSampler;
uniform vec2 resolution;
uniform float radius;
uniform float amount;
uniform float contrast;
uniform bool isTiltShift;
uniform float strength;
uniform vec2 blur;
varying vec2 outTexCoord;
vec2 Sample (in float theta, inout float r)
{
    r += 1.0 / r;
    return (r - 1.0) * vec2(cos(theta), sin(theta)) * 0.06;
}
#pragma phaserTemplate(fragmentHeader)
vec3 Bokeh (sampler2D tex, vec2 uv, float radius)
{
    vec3 acc = vec3(0.0);
    vec3 div = vec3(0.0);
    vec2 pixel = vec2(resolution.y / resolution.x, 1.0) * radius * .025;
    float r = 1.0;
    for (float j = 0.0; j < GOLDEN_ANGLE * ITERATIONS; j += GOLDEN_ANGLE)
    {
        vec3 col = boundedSampler(tex, uv + pixel * Sample(j, r)).xyz;
        col = contrast > 0.0 ? col * col * (1.0 + contrast) : col;
        vec3 bokeh = vec3(0.5) + pow(col, vec3(10.0)) * amount;
        acc += col * bokeh;
        div += bokeh;
    }
    return acc / div;
}
void main ()
{
    float shift = 1.0;
    if (isTiltShift)
    {
        vec2 uv = vec2(gl_FragCoord.xy / resolution + vec2(-0.5, -0.5)) * 2.0;
        float centerStrength = 1.0;
        shift = length(uv * blur * strength) * centerStrength;
    }
    gl_FragColor = vec4(Bokeh(uMainSampler, outTexCoord * vec2(1.0, 1.0), radius * shift), 0.0);
}`})),rn=e(((e,t)=>{var n=x(),r=$(),i=nn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterBokeh`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`radius`,e.radius),n.setUniform(`amount`,e.amount),n.setUniform(`contrast`,e.contrast),n.setUniform(`strength`,e.strength),n.setUniform(`blur`,[e.blurX,e.blurY]),n.setUniform(`isTiltShift`,e.isTiltShift),n.setUniform(`resolution`,[t.width,t.height])}})})),an=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform float uColorMatrix[20];
uniform float uAlpha;
varying vec2 outTexCoord;
void main ()
{
    vec4 c = texture2D(uMainSampler, outTexCoord);
    if (uAlpha == 0.0)
    {
        gl_FragColor = c;
        return;
    }
    if (c.a > 0.0)
    {
        c.rgb /= c.a;
    }
    vec4 result;
    result.r = (uColorMatrix[0] * c.r) + (uColorMatrix[1] * c.g) + (uColorMatrix[2] * c.b) + (uColorMatrix[3] * c.a) + uColorMatrix[4];
    result.g = (uColorMatrix[5] * c.r) + (uColorMatrix[6] * c.g) + (uColorMatrix[7] * c.b) + (uColorMatrix[8] * c.a) + uColorMatrix[9];
    result.b = (uColorMatrix[10] * c.r) + (uColorMatrix[11] * c.g) + (uColorMatrix[12] * c.b) + (uColorMatrix[13] * c.a) + uColorMatrix[14];
    result.a = (uColorMatrix[15] * c.r) + (uColorMatrix[16] * c.g) + (uColorMatrix[17] * c.b) + (uColorMatrix[18] * c.a) + uColorMatrix[19];
    vec3 rgb = mix(c.rgb, result.rgb, uAlpha);
    rgb *= result.a;
    gl_FragColor = vec4(rgb, result.a);
}`})),on=e(((e,t)=>{var n=x(),r=$(),i=an();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterColorMatrix`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uColorMatrix[0]`,e.colorMatrix.getData()),n.setUniform(`uAlpha`,e.colorMatrix.alpha)}})})),sn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform sampler2D uTransferSampler;
uniform float uColorMatrixSelf[20];
uniform float uColorMatrixTransfer[20];
uniform float uAlphaSelf;
uniform float uAlphaTransfer;
uniform vec4 uAdditions;
uniform vec4 uMultiplications;
varying vec2 outTexCoord;
#define S uColorMatrixSelf
#define T uColorMatrixTransfer
void main ()
{
    vec4 self = texture2D(uMainSampler, outTexCoord);
    if (uAlphaSelf == 0.0)
    {
        gl_FragColor = self;
        return;
    }
    if (self.a > 0.0)
    {
        self.rgb /= self.a;
    }
    vec4 resultSelf;
    resultSelf.r = (S[0] * self.r) + (S[1] * self.g) + (S[2] * self.b) + (S[3] * self.a) + S[4];
    resultSelf.g = (S[5] * self.r) + (S[6] * self.g) + (S[7] * self.b) + (S[8] * self.a) + S[9];
    resultSelf.b = (S[10] * self.r) + (S[11] * self.g) + (S[12] * self.b) + (S[13] * self.a) + S[14];
    resultSelf.a = (S[15] * self.r) + (S[16] * self.g) + (S[17] * self.b) + (S[18] * self.a) + S[19];
    if (uAlphaTransfer == 0.0)
    {
        self.rgb *= self.a;
        resultSelf.rgb *= resultSelf.a;
        gl_FragColor = mix(self, resultSelf, uAlphaSelf);
        return;
    }
    vec4 tex = texture2D(uTransferSampler, outTexCoord);
    if (tex.a > 0.0)
    {
        tex.rgb /= tex.a;
    }
    vec4 resultTransfer;
    resultTransfer.r = (T[0] * tex.r) + (T[1] * tex.g) + (T[2] * tex.b) + (T[3] * tex.a) + T[4];
    resultTransfer.g = (T[5] * tex.r) + (T[6] * tex.g) + (T[7] * tex.b) + (T[8] * tex.a) + T[9];
    resultTransfer.b = (T[10] * tex.r) + (T[11] * tex.g) + (T[12] * tex.b) + (T[13] * tex.a) + T[14];
    resultTransfer.a = (T[15] * tex.r) + (T[16] * tex.g) + (T[17] * tex.b) + (T[18] * tex.a) + T[19];
    vec4 combo = (resultSelf + resultTransfer) * uAdditions + (resultSelf * resultTransfer) * uMultiplications;
    self.rgb *= self.a;
    resultSelf.rgb *= resultSelf.a;
    combo.rgb *= combo.a;
    gl_FragColor = mix(self, mix(resultSelf, combo, uAlphaTransfer), uAlphaSelf);
}`})),cn=e(((e,t)=>{var n=x(),r=$(),i=sn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterCombineColorMatrix`,e,null,i)},setupTextures:function(e,t,n){t[1]=e.glTexture},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uTransferSampler`,1),n.setUniform(`uColorMatrixSelf[0]`,e.colorMatrixSelf.getData()),n.setUniform(`uColorMatrixTransfer[0]`,e.colorMatrixTransfer.getData()),n.setUniform(`uAlphaSelf`,e.colorMatrixSelf.alpha),n.setUniform(`uAlphaTransfer`,e.colorMatrixTransfer.alpha),n.setUniform(`uAdditions`,e.additions),n.setUniform(`uMultiplications`,e.multiplications)}})})),ln=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform sampler2D uDisplacementSampler;
uniform vec2 amount;
varying vec2 outTexCoord;
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec2 disp = (-vec2(0.5, 0.5) + texture2D(uDisplacementSampler, outTexCoord).rg) * amount;
    gl_FragColor = boundedSampler(uMainSampler, outTexCoord + disp).rgba;
}`})),un=e(((e,t)=>{var n=x(),r=$(),i=ln();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterDisplacement`,e,null,i)},setupTextures:function(e,t){t[1]=e.glTexture},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uDisplacementSampler`,1),n.setUniform(`amount`,[e.x,e.y])}})})),dn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#define DISTANCE 10.0
#define QUALITY 10.0
#pragma phaserTemplate(fragmentDefine)
precision mediump float;
uniform sampler2D uMainSampler;
varying vec2 outTexCoord;
uniform float outerStrength;
uniform float innerStrength;
uniform float scale;
uniform vec2 resolution;
uniform vec4 glowColor;
uniform bool knockout;
const float PI = 3.14159265358979323846264;
const float MAX_ALPHA = DISTANCE * (DISTANCE + 1.0) * QUALITY / 2.0;
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec2 px = vec2(1.0 / resolution.x, 1.0 / resolution.y) * scale;
    float totalAlpha = 0.0;
    float curAngle = 0.0;
    vec2 direction;
    vec2 displaced;
    vec4 color;
    for (float curDistance = 0.0; curDistance < DISTANCE; curDistance++)
    {
        curAngle += fract(sin(dot(vec2(curDistance, outTexCoord.x + outTexCoord.y), vec2(12.9898, 78.233))) * 43758.5453);
        for (float i = 0.0; i < QUALITY; i++)
        {
            curAngle += PI * 2.0 / (QUALITY);
            direction = vec2(cos(curAngle), sin(curAngle)) * px;
            displaced = outTexCoord + direction * (curDistance + 1.0);
            color = boundedSampler(uMainSampler, displaced);
            totalAlpha += (DISTANCE - curDistance) * color.a;
        }
    }
    color = boundedSampler(uMainSampler, outTexCoord);
    float alphaRatio = (totalAlpha / MAX_ALPHA);
    float innerGlowAlpha = (1.0 - alphaRatio) * innerStrength * color.a;
    float innerGlowStrength = min(1.0, innerGlowAlpha);
    vec4 innerColor = mix(color, glowColor, innerGlowStrength);
    float outerGlowAlpha = alphaRatio * outerStrength * (1.0 - color.a);
    float outerGlowStrength = min(1.0 - innerColor.a, outerGlowAlpha);
    if (knockout)
    {
        float resultAlpha = outerGlowStrength + innerGlowStrength;
        gl_FragColor = vec4(glowColor.rgb * resultAlpha, resultAlpha);
    }
    else
    {
        vec4 outerGlowColor = outerGlowStrength * glowColor.rgba;
        gl_FragColor = innerColor + outerGlowColor;
    }
}`})),fn=e(((e,t)=>{var n=x(),r=$(),i=dn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterGlow`,e,null,i,[{name:`distance_10.0`,additions:{fragmentDefine:`#define DISTANCE 10.0`},tags:[`distance`]},{name:`quality_0.1`,additions:{fragmentDefine:`#define QUALITY 0.1`},tags:[`quality`]}])},updateShaderConfig:function(e,t){var n=this.programManager,r=e.distance.toFixed(0)+`.0`,i=n.getAdditionsByTag(`distance`)[0];i.name=`distance_`+r,i.additions.fragmentDefine=`#undef DISTANCE
#define DISTANCE `+r;var a=e.quality.toFixed(0)+`.0`,o=n.getAdditionsByTag(`quality`)[0];o.name=`quality_`+a,o.additions.fragmentDefine=`#undef QUALITY
#define QUALITY `+a},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`resolution`,[t.width,t.height]),n.setUniform(`glowColor`,e.glcolor),n.setUniform(`outerStrength`,e.outerStrength),n.setUniform(`innerStrength`,e.innerStrength),n.setUniform(`scale`,e.scale),n.setUniform(`knockout`,e.knockout)}})})),pn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision highp float;
#pragma phaserTemplate(fragmentHeader)
uniform sampler2D uMainSampler;
uniform vec4 uColor;
uniform vec4 uColorFactor;
uniform bool uUnpremultiply;
uniform float uAlpha;
varying vec2 outTexCoord;
void main ()
{
    vec4 sample = texture2D(uMainSampler, outTexCoord);
    if (uUnpremultiply)
    {
        sample.rgb /= sample.a;
    }
    vec4 modulatedSample = sample * uColorFactor + uColor;
    float progress = modulatedSample.r + modulatedSample.g + modulatedSample.b + modulatedSample.a;
    vec4 rampColor = getRampAt(progress);
    rampColor.rgb *= rampColor.a;
    gl_FragColor = mix(sample, rampColor * sample.a, uAlpha);
}`})),mn=e(((e,t)=>{t.exports=`#extension GL_OES_standard_derivatives : enable
#define BAND_TREE_DEPTH 0.0
uniform sampler2D uRampTexture;
uniform vec2 uRampResolution;
uniform float uRampBandStart;
uniform bool uDither;
float decodeNumberSample(vec4 sample)
{
    return (
        sample.r * 255.0 +
        sample.g * 255.0 * 256.0 +
        sample.b * 255.0 * 256.0 * 256.0 +
        sample.a * 255.0 * 256.0 * 256.0 * 256.0
    ) / 256.0 / 256.0;
}
struct Band
{
    vec4 colorStart;
    vec4 colorEnd;
    float start;
    float end;
    int colorSpace;
    int interpolation;
    float middle;
};
Band getBand(float progress)
{
    vec2 rampStep = 1.0 / uRampResolution;
    vec2 c = rampStep / 2.0;
    float start = decodeNumberSample(texture2D(uRampTexture, c));
    float end = decodeNumberSample(texture2D(uRampTexture, vec2(1.0, 0.0) * rampStep + c));
    float TREE_OFFSET = 2.0; // Beginning of tree block.
    float index = 0.0;
    float x, y;
    for (float i = 0.0; i < BAND_TREE_DEPTH; i++)
    {
        x = mod(index + TREE_OFFSET, uRampResolution.x);
        y = floor(x / uRampResolution.x);
        float pivot = decodeNumberSample(texture2D(uRampTexture, vec2(x, y) * rampStep + c));
        if (progress > pivot)
        {
            start = pivot;
            index = index * 2.0 + 2.0;
        }
        else
        {
            end = pivot;
            index = index * 2.0 + 1.0;
        }
    }
    float bandNumber = index - uRampBandStart + TREE_OFFSET;
    float bandIndex = bandNumber * 3.0 + uRampBandStart;
    x =  mod(bandIndex, uRampResolution.x);
    y = floor(bandIndex / uRampResolution.x);
    vec4 colorStart = texture2D(uRampTexture, vec2(x, y) * rampStep + c);
    x =  mod(bandIndex + 1.0, uRampResolution.x);
    y = floor(bandIndex / uRampResolution.x);
    vec4 colorEnd = texture2D(uRampTexture, vec2(x, y) * rampStep + c);
    x =  mod(bandIndex + 2.0, uRampResolution.x);
    y = floor(bandIndex / uRampResolution.x);
    float bandData = decodeNumberSample(texture2D(uRampTexture, vec2(x, y) * rampStep + c));
    int colorSpace = int(floor(bandData / 255.0));
    int interpolation = int(floor(bandData)) - colorSpace * 255;
    return Band(colorStart, colorEnd, start, end, colorSpace, interpolation, fract(bandData) * 2.0);
}
float interpolate(float progress, int mode)
{
    if (mode == 1)
    {
        if ((progress *= 2.0) < 1.0)
        {
            return 0.5 * sqrt(1.0 - (--progress * progress));
        }
        progress = 1.0 - progress;
        return 1.0 - 0.5 * sqrt(1.0 - progress * progress);
    }
    if (mode == 2)
    {
        return sin((progress - 0.5) * 3.14159265358979323846) * 0.5 + 0.5;
    }
    if (mode == 3)
    {
        return sqrt(1.0 - (--progress * progress));
    }
    if (mode == 4)
    {
        return 1.0 - sqrt(1.0 - progress * progress);
    }
    return progress;
}
float ditherIGN(float value)
{
    float dx = dFdx(value);
    float dy = dFdy(value);
    float rateOfChange = sqrt(dx * dx + dy * dy);
    value += (fract(52.9829189 * fract(0.06711056 * gl_FragCoord.x + 0.00583715 * gl_FragCoord.y)) - 0.5) * rateOfChange;
    return value;
}
vec4 rgbaToHsva(vec4 rgba)
{
    float r = rgba.r;
    float g = rgba.g;
    float b = rgba.b;
    float a = rgba.a;
    float min = min(min(r, g), b);
    float max = max(max(r, g), b);
    float d = max - min;
    float h = 0.0;
    float s = (max == 0.0) ? 0.0 : d / max;
    float v = max;
    if (max != min)
    {
        if (max == r)
        {
            h = (g - b) / d + ((g < b) ? 6.0 : 0.0);
        }
        else if (max == g)
        {
            h = (b - r) / d + 2.0;
        }
        else
        {
            h = (r - g) / d + 4.0;
        }
        h /= 6.0;
    }
    return vec4(h, s, v, a);
}
float hsvaToRgbaConvert(float n, vec4 hsva)
{
    float k = mod(n + hsva.x * 6.0, 6.0);
    float min = min(min(k, 4.0 - k), 1.0);
    return hsva.z - hsva.z * hsva.y * max(0.0, min);
}
vec4 hsvaToRgba(vec4 hsva)
{
    return vec4(
        hsvaToRgbaConvert(5.0, hsva),
        hsvaToRgbaConvert(3.0, hsva),
        hsvaToRgbaConvert(1.0, hsva),
        hsva.a
    );
}
vec4 mixBandColor(float progress, Band band)
{
    if (band.colorSpace == 0)
    {
        return mix(band.colorStart, band.colorEnd, progress);
    }
    vec4 hsvaStart = rgbaToHsva(band.colorStart);
    vec4 hsvaEnd = rgbaToHsva(band.colorEnd);
    if (band.colorSpace == 1)
    {
        float dH = hsvaStart.x - hsvaEnd.x;
        if (dH > 0.5)
        {
            hsvaStart.x -= 1.0;
        }
        else if (dH < -0.5)
        {
            hsvaStart.x += 1.0;
        }
    }
    else if (band.colorSpace == 2)
    {
        if (hsvaStart.x > hsvaEnd.x)
        {
            hsvaStart.x -= 1.0;
        }
    }
    else if (band.colorSpace == 3)
    {
        if (hsvaStart.x < hsvaEnd.x)
        {
            hsvaStart.x += 1.0;
        }
    }
    vec4 hsvaMix = mix(hsvaStart, hsvaEnd, progress);
    hsvaMix.x = mod(hsvaMix.x, 1.0);
    return hsvaToRgba(hsvaMix);
}
vec4 getRampAt(float progress)
{
    Band band = getBand(progress);
    float bandProgress = (progress - band.start) / (band.end - band.start);
    float gamma = log(0.5) / log(band.middle);
    bandProgress = pow(bandProgress, gamma);
    bandProgress = interpolate(bandProgress, band.interpolation);
    if (uDither)
    {
        bandProgress = ditherIGN(bandProgress);
    }
    return mixBandColor(bandProgress, band);
}`})),hn=e(((e,t)=>{var n=x(),r=$(),i=pn(),a=mn();t.exports=new n({Extends:r,initialize:function(e){var t=[{name:`RAMP_0`,tags:`RAMP`,additions:{fragmentHeader:a}}];r.call(this,`FilterGradientMap`,e,null,i,t)},setupTextures:function(e,t,n){t[1]=e.ramp.glTexture},setupUniforms:function(e,t){var n=this.programManager,r=e.ramp;n.setUniform(`uRampTexture`,1),n.setUniform(`uRampResolution`,r.dataTextureResolution),n.setUniform(`uRampBandStart`,r.dataTextureFirstBand),n.setUniform(`uDither`,e.dither),n.setUniform(`uUnpremultiply`,e.unpremultiply),n.setUniform(`uColor`,e.color),n.setUniform(`uColorFactor`,e.colorFactor),n.setUniform(`uAlpha`,e.alpha)},updateShaderConfig:function(e,t){var n=e.ramp.bandTreeDepth,r=this.programManager.getAdditionsByTag(`RAMP`)[0];r.name=`RAMP_`+n,r.additions.fragmentHeader=a.replace(`#define BAND_TREE_DEPTH 0.0`,`#define BAND_TREE_DEPTH `+n+`.0`)}})})),gn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform sampler2D uEnvSampler;
uniform sampler2D uNormSampler;
uniform mat4 uViewMatrix;
uniform float uModelRotation;
uniform float uBulge;
uniform vec3 uColorFactor;
varying vec2 outTexCoord;
#define PI 3.14159265358979323846
void main()
{
    vec4 color = texture2D(uMainSampler, outTexCoord);
    vec3 normal = texture2D(uNormSampler, outTexCoord).rgb;
    vec3 normalN = normal * 2.0 - 1.0;
    float normalXYLength = length(normalN.xy);
    float angle = atan(
        normalN.y,
        normalN.x
    ) - uModelRotation;
    normalN = vec3(
        normalXYLength * cos(angle),
        normalXYLength * sin(angle),
        normalN.z
    );
    normalN = reflect(vec3(0.0, 0.0, -1.0), normalN);
    normalN = (uViewMatrix * vec4(normalN, 1.0)).xyz;
    float envX = atan(normalN.x, normalN.z) / PI;
    float envY = sin(normalN.y * PI / 2.0);
    vec2 uv = vec2(envX, envY) * 0.5 + 0.5;
    vec2 rotatedTexCoord = vec2(
        cos(-uModelRotation) * outTexCoord.x - sin(-uModelRotation) * outTexCoord.y,
        sin(-uModelRotation) * outTexCoord.x + cos(-    uModelRotation) * outTexCoord.y
    );
    uv += uBulge * (rotatedTexCoord - 0.5);
    if (uv.y < 0.0)
    {
        uv.y = abs(uv.y);
        uv.x += 0.5;
    }
    else if (uv.y > 1.0)
    {
        uv.y = 2.0 - uv.y;
        uv.x += 0.5;
    }
    vec3 environment = texture2D(uEnvSampler, uv).rgb;
    gl_FragColor = vec4(environment * color.rgb * uColorFactor, color.a);
}`})),_n=e(((e,t)=>{var n=x(),r=$(),i=gn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterImageLight`,e,null,i)},setupTextures:function(e,t,n){t[1]=e.environmentGlTexture,t[2]=e.normalGlTexture},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uEnvSampler`,1),n.setUniform(`uNormSampler`,2),n.setUniform(`uViewMatrix`,e.viewMatrix.val),n.setUniform(`uModelRotation`,e.getModelRotation()),n.setUniform(`uBulge`,e.bulge),n.setUniform(`uColorFactor`,e.colorFactor)}})})),vn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform vec4 uColor;
uniform vec4 uIsolateThresholdFeather;
varying vec2 outTexCoord;
void main()
{
    vec4 color = texture2D(uMainSampler, outTexCoord);
    vec3 unpremultipliedColor = (color.a > 0.0) ? color.rgb / color.a : vec3(0.0);
    float isolate = uIsolateThresholdFeather.x;
    float threshold = uIsolateThresholdFeather.y;
    float feather = uIsolateThresholdFeather.z;
    float match = distance(unpremultipliedColor, uColor.rgb);
    match = clamp(match - threshold, 0.0, 1.0);
    match = clamp(match / feather, 0.0, 1.0);
    if (isolate == 1.0)
    {
        match = 1.0 - match;
    }
    match = mix(1.0, match, uColor.a);
    gl_FragColor = color * match;
}`})),yn=e(((e,t)=>{var n=x(),r=$(),i=vn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterKey`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uColor`,e.color),n.setUniform(`uIsolateThresholdFeather`,[e.isolate,e.threshold,e.feather])}})})),bn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform sampler2D uMaskSampler;
uniform bool invert;
varying vec2 outTexCoord;
void main ()
{
    vec4 color = texture2D(uMainSampler, outTexCoord);
    vec4 mask = texture2D(uMaskSampler, outTexCoord);
    float a = mask.a;
    color *= invert ? (1.0 - a) : a;
    gl_FragColor = color;
}`})),xn=e(((e,t)=>{var n=x(),r=$(),i=bn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterMask`,e,null,i)},setupTextures:function(e,t,n){e.maskGameObject&&(e.needsUpdate||e.autoUpdate)&&e.updateDynamicTexture(n.width,n.height),t[1]=e.glTexture},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uMaskSampler`,1),n.setUniform(`invert`,e.invert)}})})),Sn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
#pragma phaserTemplate(fragmentHeader)
uniform sampler2D uMainSampler;
uniform mat4 uViewMatrix;
#ifdef FACING_POWER
uniform float uFacingPower;
#endif
#ifdef OUTPUT_RATIO
uniform vec3 uRatioVector;
uniform float uRatioRadius;
#endif
varying vec2 outTexCoord;
void main()
{
    vec3 normal = texture2D(uMainSampler, outTexCoord).rgb * 2.0 - 1.0;
    normal = (uViewMatrix * vec4(normal, 1.0)).xyz;
    #ifdef FACING_POWER
    normal = normalize(normal * vec3(1.0, 1.0, uFacingPower));
    #endif
    #ifdef OUTPUT_RATIO
    float ratio = dot(normal, normalize(uRatioVector));
    ratio = (ratio - 1.0 + uRatioRadius) / uRatioRadius;
    if (ratio <= 0.0)
    {
        ratio = 0.0;
    }
    normal = vec3(ratio * 2.0 - 1.0);
    #endif
    gl_FragColor = vec4((normal + 1.0) * 0.5, 1.0);
}`})),Cn=e(((e,t)=>{var n=x(),r=$(),i=Sn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterNormalTools`,e,null,i,[{name:`view`,additions:{fragmentHeader:`#define VIEW_MATRIX`},tags:[`header`]}])},updateShaderConfig:function(e,t){var n=this.programManager.getAdditionsByTag(`header`)[0];n.name=`view`,n.additions.fragmentHeader=`#define VIEW_MATRIX`,e.facingPower!==1&&(n.name+=`_facingPower`,n.additions.fragmentHeader+=`
#define FACING_POWER`),e.outputRatio&&(n.name+=`_ratio`,n.additions.fragmentHeader+=`
#define OUTPUT_RATIO`)},setupUniforms:function(e,t){var n=this.programManager;if(n.setUniform(`uViewMatrix`,e.viewMatrix.val),e.facingPower!==1&&n.setUniform(`uFacingPower`,e.facingPower),e.outputRatio){var r=e.ratioVector;n.setUniform(`uRatioVector`,[r.x,r.y,r.z]),n.setUniform(`uRatioRadius`,e.ratioRadius)}}})})),wn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform float uRadius;
uniform float uPower;
varying vec2 outTexCoord;
#define PI 3.14159265358979323846
#pragma phaserTemplate(fragmentHeader)
#define STEP_X 1.0 / SAMPLES_X
#define STEP_Y 1.0 / SAMPLES_Y
vec3 uvPanoramaNormal(vec2 uv)
{
    float y = uv.y * 2.0 - 1.0;
    float angle = (uv.x * 2.0 - 1.0) * PI;
    float x = sin(angle);
    float z = cos(angle);
    vec2 xz = vec2(x, z);
    xz *= sqrt(1.0 - y * y);
    return normalize(vec3(xz.x, y, xz.y));
}
void main()
{
    vec3 acc = vec3(0.0);
    float div = 0.0;
    vec3 texelNormal = uvPanoramaNormal(outTexCoord);
    for (float y = STEP_Y / 2.0; y < 1.0; y += STEP_Y)
    {
        float yWeight = cos((y * 2.0 - 1.0) * PI / 2.0);
        for (float x = STEP_X / 2.0; x < 1.0; x += STEP_X)
        {
            vec2 uv = vec2(x, y);
            vec3 sampleNormal = uvPanoramaNormal(uv);
            float dotProduct = dot(sampleNormal, texelNormal);
            dotProduct = (dotProduct - 1.0 + uRadius) / uRadius;
            if (dotProduct <= 0.0)
            {
                continue;
            }
            vec3 color = texture2D(uMainSampler, uv).rgb;
            color *= pow(length(color), uPower);
            acc += color * dotProduct * yWeight;
            div += dotProduct * yWeight;
        }
    }
    gl_FragColor = vec4(acc / div, 1.0);
}`})),Tn=e(((e,t)=>{var n=x(),r=$(),i=wn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterPanoramaBlur`,e,null,i,[{name:`samples_32_16`,additions:{fragmentHeader:`#define SAMPLES_X 32.0
#define SAMPLES_Y 16.0`},tags:[`samples`]}])},updateShaderConfig:function(e,t){var n=e.samplesX.toFixed(0),r=e.samplesY.toFixed(0),i=this.programManager.getAdditionsByTag(`samples`)[0];i.name=`samples_`+n+`_`+r,i.additions.fragmentHeader=`#define SAMPLES_X `+n+`.0
#define SAMPLES_Y `+r+`.0`},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uRadius`,e.radius),n.setUniform(`uPower`,e.power)}})})),En=e(((e,t)=>{var n=H(),r=x(),i=X(),a=Be();t.exports=new r({Extends:a,initialize:function(e){a.call(this,`FilterParallelFilters`,e)},run:function(e,t,r,a){this.onRunBegin(r),t.lock(this);var o=e.bottom.getActive(),s=e.top.getActive(),c=a||e.getPaddingCeil();if(o.length+s.length>0){var l=t,u=t;if(o.length>0){a=c;for(var d=0;d<o.length;d++){var f=o[d],p=this.manager.getNode(f.renderNode);l=p.run(f,l,null,a),d===0&&d<o.length-1&&(a=new n)}}if(s.length>0)for(a=c,d=0;d<s.length;d++)f=s[d],p=this.manager.getNode(f.renderNode),u=p.run(f,u,null,a),d===0&&d<s.length-1&&(a=new n);t.unlock(this),t!==l&&t!==u&&t.release();var m=e.blend;m.glTexture=u.texture,p=this.manager.getNode(`FilterBlend`),r=this.manager.getNode(`FilterBlend`).run(e.blend,l,r,a),u.release()}else{p=this.manager.getNode(`FilterBlend`);var h={blendMode:i.COPY,glTexture:t.texture,amount:1,color:[1,1,1,1]};t.unlock(this),r=p.run(h,t,r,c)}return this.onRunEnd(r),r}})})),Dn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform vec2 resolution;
uniform float amount;
varying vec2 outTexCoord;
void main ()
{
    float pixelSize = floor(2.0 + amount);
    vec2 center = pixelSize * floor(outTexCoord * resolution / pixelSize) + pixelSize * vec2(0.5, 0.5);
    vec2 corner1 = center + pixelSize * vec2(-0.5, -0.5);
    vec2 corner2 = center + pixelSize * vec2(+0.5, -0.5);
    vec2 corner3 = center + pixelSize * vec2(+0.5, +0.5);
    vec2 corner4 = center + pixelSize * vec2(-0.5, +0.5);
    vec4 pixel = 0.4 * texture2D(uMainSampler, center / resolution);
    pixel += 0.15 * texture2D(uMainSampler, corner1 / resolution);
    pixel += 0.15 * texture2D(uMainSampler, corner2 / resolution);
    pixel += 0.15 * texture2D(uMainSampler, corner3 / resolution);
    pixel += 0.15 * texture2D(uMainSampler, corner4 / resolution);
    gl_FragColor = pixel;
}`})),On=e(((e,t)=>{var n=x(),r=$(),i=Dn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterPixelate`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`amount`,e.amount),n.setUniform(`resolution`,[t.width,t.height])}})})),kn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision highp float;
uniform sampler2D uMainSampler;
uniform vec4 uSteps;
uniform vec4 uGamma;
uniform vec4 uOffset;
uniform int uMode;
uniform bool uDither;
varying vec2 outTexCoord;
vec4 rgbaToHsva(vec4 rgba)
{
    float r = rgba.r;
    float g = rgba.g;
    float b = rgba.b;
    float a = rgba.a;
    float min = min(min(r, g), b);
    float max = max(max(r, g), b);
    float d = max - min;
    float h = 0.0;
    float s = (max == 0.0) ? 0.0 : d / max;
    float v = max;
    if (max != min)
    {
        if (max == r)
        {
            h = (g - b) / d + ((g < b) ? 6.0 : 0.0);
        }
        else if (max == g)
        {
            h = (b - r) / d + 2.0;
        }
        else
        {
            h = (r - g) / d + 4.0;
        }
        h /= 6.0;
    }
    return vec4(h, s, v, a);
}
float hsvaToRgbaConvert(float n, vec4 hsva)
{
    float k = mod(n + hsva.x * 6.0, 6.0);
    float min = min(min(k, 4.0 - k), 1.0);
    return hsva.z - hsva.z * hsva.y * max(0.0, min);
}
vec4 hsvaToRgba(vec4 hsva)
{
    return vec4(
        hsvaToRgbaConvert(5.0, hsva),
        hsvaToRgbaConvert(3.0, hsva),
        hsvaToRgbaConvert(1.0, hsva),
        hsva.a
    );
}
vec4 ditherIGN(vec4 value)
{
    value += fract(52.9829189 * fract(0.06711056 * gl_FragCoord.x + 0.00583715 * gl_FragCoord.y)) - 0.5;
    return value;
}
void main ()
{
    vec4 sample = texture2D(uMainSampler, outTexCoord);
    if (uMode == 1)
    {
        sample = rgbaToHsva(sample);
    }
    sample = pow(sample, uGamma);
    sample -= uOffset;
    vec4 steps = max(uSteps - 1.0, 1.0);
    sample *= steps;
    if (uDither)
    {
        sample = ditherIGN(sample);
    }
    sample = ceil(sample - 0.5);
    sample /= steps;
    sample += uOffset;
    sample = pow(sample, 1.0 / uGamma);
    if (uMode == 1)
    {
        sample.x = mod(sample.x, 1.0);
        sample = hsvaToRgba(clamp(sample, 0.0, 1.0));
    }
    gl_FragColor = sample;
}`})),An=e(((e,t)=>{var n=x(),r=$(),i=kn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterQuantize`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uSteps`,e.steps),n.setUniform(`uGamma`,e.gamma),n.setUniform(`uOffset`,e.offset),n.setUniform(`uMode`,e.mode),n.setUniform(`uDither`,e.dither)}})})),jn=e(((e,t)=>{var n=x(),r=Be();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterSampler`,e)},run:function(e,t,n,r){this.onRunBegin(t);var i=this.manager.renderer,a=0,o=0,s=1,c=1,l=t.width,u=t.height,d=!1;return e.region?(a=e.region.x,o=e.region.y,e.region.width===void 0?d=!0:(s=e.region.width,c=e.region.height)):(s=l,c=u),i.snapshotFramebuffer(t.framebuffer,l,u,e.callback,d,a,o,s,c),this.onRunEnd(t),t}})})),Mn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
varying vec2 outTexCoord;
uniform vec2 lightPosition;
uniform vec4 color;
uniform float decay;
uniform float power;
uniform float intensity;
uniform int samples;
const int MAX = 12;
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec4 texture = boundedSampler(uMainSampler, outTexCoord);
    vec2 pc = (lightPosition - outTexCoord) * intensity;
    float shadow = 0.0;
    float limit = max(float(MAX), float(samples));
    for (int i = 0; i < MAX; ++i)
    {
        if (i >= samples)
        {
            break;
        }
        shadow += boundedSampler(uMainSampler, outTexCoord + float(i) * decay / limit * pc).a * power;
    }
    float mask = 1.0 - texture.a;
    gl_FragColor = mix(texture, color, clamp(shadow * mask, 0.0, 1.0));
}`})),Nn=e(((e,t)=>{var n=x(),r=$(),i=Mn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterShadow`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager,r=e.samples;n.setUniform(`lightPosition`,[e.x,1-e.y]),n.setUniform(`decay`,e.decay),n.setUniform(`power`,e.power/r),n.setUniform(`color`,e.glcolor),n.setUniform(`samples`,r),n.setUniform(`intensity`,e.intensity)}})})),Pn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform vec4 edge1;
uniform vec4 edge2;
uniform vec4 invert;
varying vec2 outTexCoord;
void main ()
{
    vec4 color = texture2D(uMainSampler, outTexCoord);
    color = clamp((color - edge1) / (edge2 - edge1), 0.0, 1.0);
    color = mix(color, 1.0 - color, invert);
    gl_FragColor = color;
}`})),Fn=e(((e,t)=>{var n=x(),r=$(),i=Pn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterThreshold`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`edge1`,e.edge1),n.setUniform(`edge2`,e.edge2),n.setUniform(`invert`,e.invert)}})})),In=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform float uRadius;
uniform float uStrength;
uniform vec2 uPosition;
uniform vec4 uColor;
uniform int uBlendMode;
varying vec2 outTexCoord;
void main ()
{
    float vignette = 1.0;
    vec2 position = vec2(uPosition.x, 1.0 - uPosition.y);
    float d = length(outTexCoord - position);
    if (d <= uRadius)
    {
        float g = d / uRadius;
        vignette = sin(g * 3.14 * uStrength);
    }
    vec4 color = uColor;
    vec4 texture = texture2D(uMainSampler, outTexCoord);
    if (uBlendMode == 1)
    {
        color.rgb = texture.rgb + color.rgb;
    }
    else if (uBlendMode == 2)
    {
        color.rgb = texture.rgb * color.rgb;
    }
    else if (uBlendMode == 3)
    {
        color.rgb = 1.0 - ((1.0 - texture.rgb) * (1.0 - color.rgb));
    }
    gl_FragColor = mix(texture, color, vignette);
}`})),Ln=e(((e,t)=>{var n=x(),r=$(),i=In();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterVignette`,e,null,i)},setupUniforms:function(e,t){var n=this.programManager,r=e.color;n.setUniform(`uRadius`,e.radius),n.setUniform(`uStrength`,e.strength),n.setUniform(`uPosition`,[e.x,e.y]),n.setUniform(`uColor`,[r.redGL,r.greenGL,r.blueGL,r.alphaGL]),n.setUniform(`uBlendMode`,e.blendMode)}})})),Rn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
uniform sampler2D uMainSampler2;
uniform vec4 uProgress_WipeWidth_Direction_Axis;
uniform float uReveal;
varying vec2 outTexCoord;
void main ()
{
    vec4 color0;
    vec4 color1;
    if (uReveal == 0.0)
    {
        color0 = texture2D(uMainSampler, outTexCoord);
        color1 = texture2D(uMainSampler2, outTexCoord);
    }
    else
    {
        color0 = texture2D(uMainSampler2, outTexCoord);
        color1 = texture2D(uMainSampler, outTexCoord);
    }
    float distance = uProgress_WipeWidth_Direction_Axis.x;
    float width = uProgress_WipeWidth_Direction_Axis.y;
    float direction = uProgress_WipeWidth_Direction_Axis.z;
    float axis = outTexCoord.x;
    if (uProgress_WipeWidth_Direction_Axis.w == 1.0)
    {
        axis = outTexCoord.y;
    }
    float adjust = mix(width, -width, distance);
    float value = smoothstep(distance - width, distance + width, abs(direction - axis) + adjust);
    gl_FragColor = mix(color1, color0, value);
}`})),zn=e(((e,t)=>{var n=x(),r=$(),i=Rn();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`FilterWipe`,e,null,i)},setupTextures:function(e,t,n){t[1]=e.wipeTexture.get().glTexture},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uMainSampler2`,1),n.setUniform(`uProgress_WipeWidth_Direction_Axis`,[e.progress,e.wipeWidth,e.direction,e.axis]),n.setUniform(`uReveal`,e.reveal)}})})),Bn=e(((e,t)=>{var n=x(),r=_(),i=Q();t.exports=new n({Extends:i,initialize:function(e){i.call(this,`ListCompositor`,e)},run:function(e,t,n,i){this.onRunBegin(e);for(var a=e,o=e.blendMode,s=o,c=this.manager.renderer,l=0;l<t.length;l++){var u=t[l];u.blendMode!==s&&u.blendMode!==r.BlendModes.SKIP_CHECK&&(a!==e&&a.release(),s=u.blendMode,s===o?a=e:(a=e.getClone(),a.setBlendMode(s),a.use())),u.renderWebGLStep(c,u,a,n,i,t,l)}a!==e&&a.release(),this.onRunEnd(e)}})})),Vn=e(((e,t)=>{var n=x(),r=C(),i=Q();t.exports=new n({Extends:i,initialize:function(e){i.call(this,`RebindContext`,e),this._state={bindings:{activeTexture:0,arrayBuffer:null,elementArrayBuffer:null,framebuffer:null,program:null,renderbuffer:null},vao:null}},run:function(e){this.onRunBegin(e);var t=this.manager.renderer,n=t.glWrapper;t.clearFramebuffer(void 0,void 0,0),n.update(r(this._state,n.state),!0),t.glTextureUnits.unbindAllUnits(),this.onRunEnd(e)}})})),Hn=e(((e,t)=>{var n=x(),r=Q();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`StrokePath`,e),this.drawLineNode=this.manager.getNode(`DrawLine`),this._vertices=[],this._colors=[],this._indices=[],this._maxSharedSegments=128,this.miterLimit=10,this._points=[],this._coords=[]},runShape:function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){var m=n.length;if(m<2)return!0;for(var h=n[0].width,g=1;g<m;g++)if(n[g].width!==h)return!1;if(!r&&(n[0].x!==n[m-1].x||n[0].y!==n[m-1].y))return!1;var _=this._points,v=0,y=l*l,b=h*h*1e-6,x=0,S=0,C,w;for(g=0;g<m;g++){var T=n[g];if(v>0){if(C=T.x-x,w=T.y-S,C*C+w*w<=b)continue;if(y&&g<m-1){var E=i.getX(C,w)-i.tx,D=i.getY(C,w)-i.ty;if(E*E+D*D<=y)continue}}x=T.x,S=T.y,_[v*2]=x,_[v*2+1]=S,v++}if(!r)for(;v>1&&(C=_[v*2-2]-_[0],w=_[v*2-1]-_[1],!(C*C+w*w>b));)v--;return t.batchStroke(e,i,_,v,!r,h/2,f,a,o,s,c,u,d,p),!0},getIndices:function(e,t,n){n=t&&n;var r=e<=this._maxSharedSegments,i=e*4+ +!!t+(n?2:0),a;if(r&&(a=this._indices[i]))return a;a=[];for(var o=0,s=0;s<e;s++){var c=(s+1)*4;a[o++]=c-4,a[o++]=c-3,a[o++]=c-2,a[o++]=c-2,a[o++]=c-1,a[o++]=c-4,t&&s>0&&(a[o++]=c-4,a[o++]=c-3,a[o++]=c-6,a[o++]=c-6,a[o++]=c-5,a[o++]=c-4,n&&s===e-1&&(a[o++]=c-2,a[o++]=c-1,a[o++]=0,a[o++]=0,a[o++]=1,a[o++]=c-2))}return r&&(this._indices[i]=a),a},run:function(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m){if(this.onRunBegin(e),p===void 0&&(p=this.miterLimit),t.sdf&&this.runShape(e,t,n,i,a,o,s,c,l,u,d,f,p,m))this.onRunEnd(e);else{var h=this.drawLineNode,g=n.length-1,_,v,y=!1,b=!1;r>2&&g>1&&(y=!0,i||(b=!0));for(var x=this._vertices,S=0,C=this._colors,w=0,T=0,E,D,O,k,A=u*u,j,M,N=0;N<g;N+=M){if(j=N===g-1,M=1,_=n[N],v=n[N+M],A&&!j)for(E=v.x-_.x,D=v.y-_.y,O=a.getX(E,D)-a.tx,k=a.getY(E,D)-a.ty;N+M<g-1&&O*O+k*k<=A;)M++,v=n[N+M],E=v.x-_.x,D=v.y-_.y,O=a.getX(E,D)-a.tx,k=a.getY(E,D)-a.ty;h.run(e,m?null:a,_.x,_.y,v.x,v.y,_.width/2,v.width/2,x,S),S+=8,C[w++]=o,C[w++]=c,C[w++]=l,C[w++]=s,T++}var P=this.getIndices(T,y,b);if(m){var F=this._coords;for(N=0;N<S;N+=2){var I=x[N],L=x[N+1];F[N]=m[0]*I+m[2]*L+m[4],F[N+1]=m[1]*I+m[3]*L+m[5],x[N]=a.getX(I,L),x[N+1]=a.getY(I,L)}(t.batchGradient?t:this.manager.getNode(`BatchHandlerShape`)).batchGradient(e,P,x,F,m[6],m[7],o,d)}else t.batch(e,P,x,C,d);this.onRunEnd(e)}}})})),Un=e(((e,t)=>{var n=x(),r=C(),i=Z(),a=yt(),o=Q(),s=i.getTintAppendFloatAlpha;t.exports=new n({Extends:o,initialize:function(e,t){t=r(t||{},this.defaultConfig),o.call(this,t.name,e),this.batchHandler=t.batchHandler,this._renderOptions={multiTexturing:!0,lighting:null,smoothPixelArt:null},this._lightingOptions={normalGLTexture:null,normalMapRotation:0,selfShadow:{enabled:!1,penumbra:0,diffuseFlatThreshold:0}},this._tints=new Uint32Array(8)},defaultConfig:{name:`SubmitterQuad`,role:`Submitter`,batchHandler:`BatchHandler`},run:function(e,t,n,r,i,o,c,l,u){this.onRunBegin(e);var d,f,p,m,h,g,_,v,y;i.run&&i.run(e,t,r),o.run&&o.run(e,t,i,n,r),c?(c.run&&c.run(e,t,r),d=c.tintEffect,f=c.tintTopLeft,p=c.tintBottomLeft,m=c.tintTopRight,h=c.tintBottomRight,g=c.tint2TopLeft,_=c.tint2BottomLeft,v=c.tint2TopRight,y=c.tint2BottomRight):(d=t.tintMode,f=s(t.tintTopLeft,t._alphaTL),p=s(t.tintBottomLeft,t._alphaBL),m=s(t.tintTopRight,t._alphaTR),h=s(t.tintBottomRight,t._alphaBR),g=t.tint2TopLeft,_=t.tint2BottomLeft,v=t.tint2TopRight,y=t.tint2BottomRight);var b=o.quad,x=i.uvSource;this.setRenderOptions(t,l,u);var S=t.customRenderNodes[this.batchHandler]||t.defaultRenderNodes[this.batchHandler];if(S.batch===a.prototype.batch){var C=this._tints;if(C[0]=f,C[1]=p,C[2]=m,C[3]=h,g===void 0){var w=d<<24;C[4]=w,C[5]=w,C[6]=w,C[7]=w}else C[4]=s(g,d/255),C[5]=s(_,d/255),C[6]=s(v,d/255),C[7]=s(y,d/255);S.batchQuad(e,i.frame.source.glTexture,b,x,C,this._renderOptions)}else{var T=x.u0,E=x.v0,D=x.u1,O=x.v1;S.batch(e,i.frame.source.glTexture,b[0],b[1],b[2],b[3],b[6],b[7],b[4],b[5],T,E,D-T,O-E,d,f,p,m,h,this._renderOptions,g,_,v,y)}this.onRunEnd(e)},setRenderOptions:function(e,t,n){var r=this._renderOptions,i,a;if(e.displayTexture?(i=e.displayTexture,a=e.displayFrame.sourceIndex):e.texture?(i=e.texture,a=e.frame.sourceIndex):e.tileset&&(i=Array.isArray(e.tileset)?e.tileset[0].image:e.tileset.image,a=0),e.lighting){t||i&&(t=i.dataSource[a]),t=t?t.glTexture:this.manager.renderer.normalTexture,isNaN(n)&&(n=e.rotation,e.parentContainer&&(n=e.getWorldTransformMatrix(this._tempMatrix,this._tempMatrix2).rotationNormalized));var o=e.selfShadow,s=o.enabled;s===null&&(s=e.scene.sys.game.config.selfShadow),this._lightingOptions.normalGLTexture=t,this._lightingOptions.normalMapRotation=n,this._lightingOptions.selfShadow.enabled=s,this._lightingOptions.selfShadow.penumbra=o.penumbra,this._lightingOptions.selfShadow.diffuseFlatThreshold=o.diffuseFlatThreshold,r.lighting=this._lightingOptions}else r.lighting=null;r.smoothPixelArt=i&&i.smoothPixelArt!==null?i.smoothPixelArt:e.scene.sys.game.config.smoothPixelArt}})})),Wn=e(((e,t)=>{var n=F(),r=x(),i=C(),a=Z(),o=Un(),s=a.getTintAppendFloatAlpha;t.exports=new r({Extends:o,initialize:function(e,t){t=i(t||{},this.defaultConfig),o.call(this,e,t),this._tempPoint=new n},defaultConfig:{name:`SubmitterMeshToQuad`,role:`Submitter`,batchHandler:`BatchHandler`},run:function(e,t,n,r,i,a){this.onRunBegin(e),r.setupMatrix(e,t,n);var o=4;if(t.useOrderedIndices&&t.indicesOrdered){for(var s=t.indicesOrdered,c=0;c<s.length;c+=o*2)this._submitQuad(s[c],s[c+1],s[c+2],s[c+6],s[c+3],e,t,n,r,i,a);this.onRunEnd(e)}else{for(var l=t.indices,u=0;u<l.length;u+=o)this._submitQuad(l[u],l[u+1],l[u+2],l[u+2],l[u+3],e,t,n,r,i,a);this.onRunEnd(e)}},_submitQuad:function(e,t,n,r,i,a,o,c,l,u,d){var f=4,p=o.vertices[e*f],m=o.vertices[e*f+1],h=o.vertices[e*f+2],g=o.vertices[e*f+3],_=o.vertices[t*f],v=o.vertices[t*f+1],y=o.vertices[t*f+2],b=o.vertices[t*f+3],x=o.vertices[n*f],S=o.vertices[n*f+1],C=o.vertices[n*f+2],w=o.vertices[n*f+3],T=o.vertices[r*f],E=o.vertices[r*f+1],D=o.vertices[r*f+2],O=o.vertices[r*f+3];o.flipV&&(g=1-g,b=1-b,w=1-w,O=1-O);var k=o.tintMode,A=s(o.tint,o.alpha),j=o.tint2,M=this._tempPoint;M.set(p,m),l.transformVertex(M),p=M.x,m=M.y,M.set(_,v),l.transformVertex(M),_=M.x,v=M.y,M.set(x,S),l.transformVertex(M),x=M.x,S=M.y,M.set(T,E),l.transformVertex(M),T=M.x,E=M.y,this.setRenderOptions(o,u,d),(o.customRenderNodes[this.batchHandler]||o.defaultRenderNodes[this.batchHandler]).batchWithUV(a,o.texture.source[i].glTexture,_,v,p,m,T,E,x,S,y,b,h,g,D,O,C,w,k,A,A,A,A,this._renderOptions,j,j,j,j)}})})),Gn=e(((e,t)=>{var n=x(),r=Un();t.exports=new n({Extends:r,initialize:function(e,t){r.call(this,e,t),this._renderOptions.clampFrame=!0,this._layer=null},setupLayer:function(e,t){this.setRenderOptions(t),this._layer=t},endLayer:function(){this._layer=null},defaultConfig:{name:`SubmitterTile`,role:`Submitter`,batchHandler:`BatchHandler`},run:function(e,t,n,r,i,a,o,s,c){this.onRunBegin(e);var l,u,d,f,p,m,h,g,_;if(i.run&&i.run(e,t,r),a.run&&a.run(e,t,i,n,r),o)o.run&&o.run(e,t,r),l=o.tintEffect,u=o.tintTopLeft,d=o.tintBottomLeft,f=o.tintTopRight,p=o.tintBottomRight,m=o.tint2TopLeft,h=o.tint2BottomLeft,g=o.tint2TopRight,_=o.tint2BottomRight;else{l=t.tintMode;var v=0xffffffff;u=v,d=v,f=v,p=v;var y=0;m=y,h=y,g=y,_=y}var b=i.frame,x=a.quad,S=i.uvSource,C=S.u0,w=S.v0,T=S.u1,E=S.v1;(this._layer!==t||s||c!==void 0)&&this.setRenderOptions(t,s,c),(t.customRenderNodes[this.batchHandler]||t.defaultRenderNodes[this.batchHandler]).batch(e,b.source.glTexture,x[0],x[1],x[2],x[3],x[6],x[7],x[4],x[5],C,w,T-C,E-w,l,u,d,f,p,this._renderOptions,C,E,C,w,T,E,T,w,m,h,g,_),this.onRunEnd(e)}})})),Kn=e(((e,t)=>{t.exports=function(e,t){return{name:e+`Anims`,additions:{fragmentDefine:`#undef MAX_ANIM_FRAMES
#define MAX_ANIM_FRAMES `+e},tags:[`MAXANIMS`],disable:!!t}}})),qn=e(((e,t)=>{t.exports=function(e){return{name:`SampleNormal`,additions:{defineSamples:`vec4 normal;`,getSamples:`samples.normal = texture2D(uNormSampler, texCoord, -16.0);`,mixSamples:`samples.normal = mix(samples1.normal, samples2.normal, alpha);`,declareSamples:`vec3 normal = normalize(samples.normal.rgb * 2.0 - 1.0);`},tags:[`LIGHTING`],disable:!!e}}})),Jn=e(((e,t)=>{t.exports=`#version 100
#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#define DATA_PRECISION highp
#else
precision mediump float;
#define DATA_PRECISION mediump
#endif
/* Redefine MAX_ANIM_FRAMES to support animations with different frame numbers. */
#define MAX_ANIM_FRAMES 0
#pragma phaserTemplate(fragmentDefine)
uniform vec2 uResolution;
uniform sampler2D uMainSampler;
uniform DATA_PRECISION sampler2D uLayerSampler;
uniform vec2 uMainResolution;
uniform vec2 uLayerResolution;
uniform float uTileColumns;
uniform vec4 uTileWidthHeightMarginSpacing;
uniform float uAlpha;
uniform float uTime;
#if MAX_ANIM_FRAMES > 0
uniform DATA_PRECISION sampler2D uAnimSampler;
uniform vec2 uAnimResolution;
#endif
varying vec2 outTexCoord;
varying vec2 outTileStride;
#pragma phaserTemplate(outVariables)
vec2 getTexRes ()
{
    return uMainResolution;
}
vec4 texelBytes (vec4 texel)
{
    return floor(texel * 255.0 + 0.5);
}
float floatTexel (vec4 texel)
{
    vec4 bytes = texelBytes(texel);
    return bytes.r + (bytes.g * 256.0) + (bytes.b * 256.0 * 256.0) + (bytes.a * 256.0 * 256.0 * 256.0);
}
vec2 indexToGrid (float index, float width)
{
    float row = floor((index + 0.5) / width);
    return vec2(index - row * width, row);
}
struct Tile
{
    float index;
    vec2 uv; // In texels.
    #if MAX_ANIM_FRAMES > 0
    bool animated;
    #endif
    bool empty;
};
Tile getLayerData (vec2 coord)
{
    vec2 texelCoord = coord * uLayerResolution;
    vec2 tile = floor(texelCoord);
    vec2 uv = fract(texelCoord);
    uv.y = 1.0 - uv.y;
    vec4 texel = texelBytes(texture2D(uLayerSampler, (tile + 0.5) / uLayerResolution));
    float flags = texel.a;
    /* Check for empty tile flag in bit 28. */
    if (flags == 16.0)
    {
        return Tile(
            0.0,
            vec2(0.0),
            #if MAX_ANIM_FRAMES > 0
            false,
            #endif
            true
        );
    }
    /* Bit 31 is flipX. */
    bool flipX = flags > 127.0;
    /* Bit 30 is flipY. */
    bool flipY = mod(flags, 128.0) > 63.0;
    #if MAX_ANIM_FRAMES > 0
    /* Bit 29 is animation. */
    bool animated = mod(flags, 64.0) > 31.0;
    #endif
    #ifdef FEATURE_TILEROTATION
    /* Bit 24 swaps the axes. Combined with the flip flags, this rotates the tile by 90 or 270 degrees. */
    if (mod(flags, 2.0) > 0.5)
    {
        uv = uv.yx;
    }
    #endif
    if (flipX)
    {
        uv.x = 1.0 - uv.x;
    }
    if (flipY)
    {
        uv.y = 1.0 - uv.y;
    }
    float index = texel.r + (texel.g * 256.0) + (texel.b * 256.0 * 256.0);
    return Tile(
        index,
        uv * uTileWidthHeightMarginSpacing.xy,
        #if MAX_ANIM_FRAMES > 0
        animated,
        #endif
        false
    );
}
vec2 getFrameCorner (float index)
{
    vec2 xy = indexToGrid(index, uTileColumns);
    return xy * outTileStride + uTileWidthHeightMarginSpacing.zz;
}
#if MAX_ANIM_FRAMES > 0
float animationIndex (float index)
{
    float animTextureWidth = uAnimResolution.x;
    vec2 index2D = indexToGrid(index, animTextureWidth);
    vec4 animDurationTexel = texture2D(uAnimSampler, (index2D + 0.5) / uAnimResolution);
    index2D = indexToGrid(index + 1.0, animTextureWidth);
    vec4 animIndexTexel = texture2D(uAnimSampler, (index2D + 0.5) / uAnimResolution);
    float animDuration = floatTexel(animDurationTexel);
    float animIndex = floatTexel(animIndexTexel);
    float animTime = mod(uTime, animDuration);
    float animTimeAccum = 0.0;
    for (int i = 0; i < MAX_ANIM_FRAMES; i++)
    {
        index2D = indexToGrid(animIndex, animTextureWidth);
        animDurationTexel = texture2D(uAnimSampler, (index2D + 0.5) / uAnimResolution);
        float frameDuration = floatTexel(animDurationTexel);
        animTimeAccum += frameDuration;
        if (animTime <= animTimeAccum)
        {
            break;
        }
        animIndex += 2.0;
    }
    animIndex += 1.0;
    index2D = indexToGrid(animIndex, animTextureWidth);
    animIndexTexel = texture2D(uAnimSampler, (index2D + 0.5) / uAnimResolution);
    float animFrameIndex = floatTexel(animIndexTexel);
    return animFrameIndex;
}
#endif
vec2 getTileTexelCoord (Tile tile)
{
    if (tile.empty)
    {
        return vec2(0.0);
    }
    float index = tile.index;
    #if MAX_ANIM_FRAMES > 0
    if (tile.animated)
    {
        index = animationIndex(index);
    }
    #endif
    vec2 frameCorner = getFrameCorner(index);
    #ifdef FEATURE_BORDERFILTER
    return frameCorner + tile.uv;
    #else
    return clamp(
        frameCorner + tile.uv,
        frameCorner + 0.5,
        frameCorner + uTileWidthHeightMarginSpacing.xy - 0.5
    );
    #endif
}
#pragma phaserTemplate(fragmentHeader)
struct Samples {
    vec4 color;
    #pragma phaserTemplate(defineSamples)
};
Samples getColorSamples (vec2 texCoord)
{
    Samples samples;
    samples.color = texture2D(
        uMainSampler,
        vec2(texCoord.x, 1.0 - texCoord.y),
        -16.0
    );
    #pragma phaserTemplate(getSamples)
    return samples;
}
Samples mixSamples (Samples samples1, Samples samples2, float alpha)
{
    Samples samples;
    samples.color = mix(samples1.color, samples2.color, alpha);
    #pragma phaserTemplate(mixSamples)
    return samples;
}
Samples getFinalSamples (Tile tile, vec2 layerTexCoord)
{
    vec2 texelCoord = getTileTexelCoord(tile);
    vec2 texCoord = texelCoord / uMainResolution;
    #pragma phaserTemplate(texCoord)
    #ifndef FEATURE_BORDERFILTER
    return getColorSamples(texCoord);
    #else
    #pragma phaserTemplate(finalSamples)
    vec2 wh = uTileWidthHeightMarginSpacing.xy;
    vec2 frameCorner = getFrameCorner(tile.index);
    vec2 frameCornerOpposite = frameCorner + wh;
    vec2 texCoordClamped = clamp(texCoord, (frameCorner + 0.5) / uMainResolution, (frameCornerOpposite - 0.5) / uMainResolution);
    vec2 dTexelCoord = (texCoord - texCoordClamped) * uMainResolution;
    dTexelCoord.y = -dTexelCoord.y;
    vec2 offsets = sign(dTexelCoord);
    Samples samples0 = getColorSamples(texCoordClamped);
    if (offsets.x == 0.0)
    {
        if (offsets.y == 0.0)
        {
            return samples0;
        }
        Tile tileY = getLayerData(layerTexCoord + (offsets - dTexelCoord) / wh / uLayerResolution);
        vec2 texelCoordY = getTileTexelCoord(tileY);
        vec2 texCoordY = texelCoordY / uMainResolution;
        Samples samplesY = getColorSamples(texCoordY);
        return mixSamples(samples0, samplesY, abs(dTexelCoord.y));
    }
    else
    {
        if (offsets.y == 0.0)
        {
            Tile tileX = getLayerData(layerTexCoord + (offsets - dTexelCoord) / wh / uLayerResolution);
            vec2 texelCoordX = getTileTexelCoord(tileX);
            vec2 texCoordX = texelCoordX / uMainResolution;
            Samples samplesX = getColorSamples(texCoordX);
            return mixSamples(samples0, samplesX, abs(dTexelCoord.x));
        }
        Tile tileX = getLayerData(layerTexCoord + (offsets * vec2(1.0, 0.0) - dTexelCoord) / wh / uLayerResolution);
        vec2 texelCoordX = getTileTexelCoord(tileX);
        vec2 texCoordX = texelCoordX / uMainResolution;
        Samples samplesX = getColorSamples(texCoordX);
        Tile tileY = getLayerData(layerTexCoord + (offsets * vec2(0.0, 1.0) - dTexelCoord) / wh / uLayerResolution);
        vec2 texelCoordY = getTileTexelCoord(tileY);
        vec2 texCoordY = texelCoordY / uMainResolution;
        Samples samplesY = getColorSamples(texCoordY);
        Tile tileXY = getLayerData(layerTexCoord + (offsets - dTexelCoord) / wh / uLayerResolution);
        vec2 texelCoordXY = getTileTexelCoord(tileXY);
        vec2 texCoordXY = texelCoordXY / uMainResolution;
        Samples samplesXY = getColorSamples(texCoordXY);
        Samples samples1 = mixSamples(samples0, samplesX, abs(dTexelCoord.x));
        Samples samples2 = mixSamples(samplesY, samplesXY, abs(dTexelCoord.x));
        return mixSamples(samples1, samples2, abs(dTexelCoord.y));
    }
    #endif
}
void main ()
{
    vec2 layerTexCoord = outTexCoord;
    Tile tile = getLayerData(layerTexCoord);
    if (tile.empty)
    {
        discard;
    }
    Samples samples = getFinalSamples(tile, layerTexCoord);
    vec4 fragColor = samples.color;
    #pragma phaserTemplate(declareSamples)
    #pragma phaserTemplate(fragmentProcess)
    fragColor *= uAlpha;
    gl_FragColor = fragColor;
}`})),Yn=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(vertexDefine)
uniform mat4 uProjectionMatrix;
uniform vec2 uResolution;
uniform vec4 uTileWidthHeightMarginSpacing;
attribute vec2 inPosition;
attribute vec2 inTexCoord;
varying vec2 outTexCoord;
varying vec2 outTileStride;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(vertexHeader)
void main ()
{
    gl_Position = uProjectionMatrix * vec4(inPosition, 1.0, 1.0);
    outTexCoord = inTexCoord;
    outTileStride = uTileWidthHeightMarginSpacing.xy + uTileWidthHeightMarginSpacing.ww;
    #pragma phaserTemplate(vertexProcess)
}`})),Xn=e(((e,t)=>{var n=A(),r=F(),i=x(),a=C(),o=We(),s=Kn(),c=$e(),l=tt(),u=at(),d=qn(),f=vt(),p=Jn(),m=Yn(),h=Ge(),g=Q(),_=Z();t.exports=new i({Extends:g,initialize:function(e,t){var i=e.renderer,s=a(t||{},this.defaultConfig),c=s.name;if(this._completeLayout(s),g.call(this,c,e),this.config=s,this.indexBuffer=i.genericQuadIndexBuffer,this.vertexBufferLayout=new h(i,s.vertexBufferLayout,null),this.programManager=new o(i,[this.vertexBufferLayout],this.indexBuffer),this.programManager.setBaseShader(s.shaderName,s.vertexSource,s.fragmentSource),s.shaderAdditions)for(var l=0;l<s.shaderAdditions.length;l++){var u=s.shaderAdditions[l];this.programManager.addAddition(u)}if(s.shaderFeatures)for(l=0;l<s.shaderFeatures.length;l++)this.programManager.addFeature(s.shaderFeatures[l]);this._spriteMatrix=new n,this._calcMatrix=new n,this._lightVector=new r,this._quad=new Float32Array(8)},defaultConfig:{name:`SubmitterTilemapGPULayer`,shaderName:`TilemapGPULayer`,vertexSource:m,fragmentSource:p,shaderAdditions:[f(!0),d(!0),u(!0),l(!0),c(!0)],vertexBufferLayout:{usage:`DYNAMIC_DRAW`,count:4,layout:[{name:`inPosition`,size:2},{name:`inTexCoord`,size:2}]}},_completeLayout:function(e){var t=e.vertexBufferLayout;e.vertexBufferLayout={},e.vertexBufferLayout.usage=t.usage,e.vertexBufferLayout.count=t.count||4,e.vertexBufferLayout.layout=[];for(var n=e.vertexBufferLayoutRemove||[],r=0;r<t.layout.length;r++){var i=t.layout[r];n.indexOf(i.name)===-1&&(e.vertexBufferLayout.layout[r]={name:i.name,size:i.size||1,type:i.type||`FLOAT`,normalized:i.normalized||!1})}if(e.vertexBufferLayoutAdd){var a=e.vertexBufferLayoutAdd||[];for(r=0;r<a.length;r++){var o=a[r];e.vertexBufferLayout.layout.push({name:o.name,size:o.size||1,type:o.type||`FLOAT`,normalized:o.normalized||!1})}}},setupUniforms:function(e,t){var n=this.programManager;n.setUniform(`uResolution`,[e.width,e.height]),e.renderer.setProjectionMatrixFromDrawingContext(e),n.setUniform(`uProjectionMatrix`,e.renderer.projectionMatrix.val);var r=t.tileset,i=r.glTexture,a=t.layerDataTexture,o=r.getAnimationDataTexture(e.renderer);n.setUniform(`uMainSampler`,0),n.setUniform(`uLayerSampler`,1),n.setUniform(`uAnimSampler`,2),n.setUniform(`uMainResolution`,[i.width,i.height]),n.setUniform(`uLayerResolution`,[a.width,a.height]),n.setUniform(`uAnimResolution`,[o.width,o.height]),n.setUniform(`uTileColumns`,r.columns),n.setUniform(`uTileWidthHeightMarginSpacing`,[r.tileWidth,r.tileHeight,r.tileMargin,r.tileSpacing]),n.setUniform(`uAlpha`,t.alpha),n.setUniform(`uTime`,t.timeElapsed),_.updateLightingUniforms(t.lighting,e,n,3,this._lightVector,t.selfShadow.enabled,t.selfShadow.penumbra,t.selfShadow.diffuseFlatThreshold)},updateRenderOptions:function(e,t){var n=this.programManager,r=e.tileset.image,i=t.alphaStrategy,a=n.getAdditionsByTag(`ALPHA_DISCARD`)[0];if(a){var o=i===`keep`,l=i===`dither`,u=typeof i==`number`?i:void 0;n.replaceAddition(a.name,c(o,l,u))}var d=n.getAdditionsByTag(`MAXANIMS`)[0];d&&n.removeAddition(d.name),e.tileset.maxAnimationLength>0&&n.addAddition(s(e.tileset.maxAnimationLength));for(var f=e.lighting,p=n.getAdditionsByTag(`LIGHTING`),m=0;m<p.length;m++){var h=p[m];h.disable=!f}if(f){var g=n.getAddition(`DefineLights`);g&&(g.additions.fragmentDefine=`#define LIGHT_COUNT `+this.manager.renderer.config.maxLights)}var _=e.selfShadow.enabled;_===null&&(_=e.scene.sys.game.config.selfShadow),_?n.addFeature(`SELFSHADOW`):n.removeFeature(`SELFSHADOW`);var v=r.smoothPixelArt;v===null&&(v=e.scene.sys.game.config.smoothPixelArt);var y=n.getAddition(`SmoothPixelArt`);y&&(y.disable=!v),r.source[0].glTexture.magFilter===this.manager.renderer.gl.LINEAR?n.addFeature(`BORDERFILTER`):n.removeFeature(`BORDERFILTER`),e._hasSwappedAxes?n.addFeature(`TILEROTATION`):n.removeFeature(`TILEROTATION`)},run:function(e,t,n){var r=this.manager,i=r.renderer;r.startStandAloneRender(),this.onRunBegin(e);var a=e.camera,o=this._spriteMatrix,s=this._calcMatrix,c=this._quad,l=t.x,u=t.y,d=t.width,f=t.height;s.copyWithScrollFactorFrom(a.getViewMatrix(!e.useCanvas),a.scrollX,a.scrollY,t.scrollFactorX,t.scrollFactorY),n&&s.multiply(n),o.applyITRS(l,u,0,t.scaleX,t.scaleY),s.multiply(o),s.setQuad(0,0,d,f,c);var p=this.vertexBufferLayout.layout.stride,m=this.vertexBufferLayout.buffer,h=m.viewF32,g=0;h[g++]=c[2],h[g++]=c[3],h[g++]=0,h[g++]=0,h[g++]=c[0],h[g++]=c[1],h[g++]=0,h[g++]=1,h[g++]=c[4],h[g++]=c[5],h[g++]=1,h[g++]=0,h[g++]=c[6],h[g++]=c[7],h[g++]=1,h[g++]=1,m.update(p*4);var _=t.tileset,v=_.glTexture,y=_.getAnimationDataIndexMap(i).size>0,b=[v,t.layerDataTexture];if(y&&(b[2]=_.getAnimationDataTexture(i)),t.lighting){var x=_.image.dataSource[0];x=x?x.glTexture:this.manager.renderer.normalTexture,b[3]=x}this.updateRenderOptions(t,e);var S=this.programManager,C=S.getCurrentProgramSuite();if(C){var w=C.program,T=C.vao;this.setupUniforms(e,t),S.applyUniforms(w),i.drawElements(e,b,w,T,4,0)}this.onRunEnd(e)}})})),Zn=e(((e,t)=>{var n=x(),r=Z(),i=Un(),a=r.getTintAppendFloatAlpha;t.exports=new n({Extends:i,initialize:function(e,t){i.call(this,e,t),this._renderOptions.wrapFrame=!0},defaultConfig:{name:`SubmitterTileSprite`,role:`Submitter`,batchHandler:`BatchHandler`},run:function(e,t,n,r,i,o,s,c,l){this.onRunBegin(e);var u,d,f,p,m,h,g,_,v;i.run&&i.run(e,t,r),o.run&&o.run(e,t,i,n,r),s?(s.run&&s.run(e,t,r),u=s.tintEffect,d=s.tintTopLeft,f=s.tintBottomLeft,p=s.tintTopRight,m=s.tintBottomRight,h=s.tint2TopLeft,g=s.tint2BottomLeft,_=s.tint2TopRight,v=s.tint2BottomRight):(u=t.tintMode,d=a(t.tintTopLeft,t._alphaTL),f=a(t.tintBottomLeft,t._alphaBL),p=a(t.tintTopRight,t._alphaTR),m=a(t.tintBottomRight,t._alphaBR),h=t.tint2TopLeft,g=t.tint2BottomLeft,_=t.tint2TopRight,v=t.tint2BottomRight);var y=i.frame,b=o.quad,x=y,S=x.u0,C=x.v0,w=x.u1,T=x.v1,E=i.uvMatrix.quad;this.setRenderOptions(t,c,l),this._lightingOptions.normalMapRotation+=t.tileRotation,(t.customRenderNodes[this.batchHandler]||t.defaultRenderNodes[this.batchHandler]).batch(e,y.source.glTexture,b[0],b[1],b[2],b[3],b[6],b[7],b[4],b[5],S,C,w-S,T-C,u,d,f,p,m,this._renderOptions,E[0],E[1],E[2],E[3],E[6],E[7],E[4],E[5],h,g,_,v),this.onRunEnd(e)}})})),Qn=e(((e,t)=>{var n=x(),r=Q();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`TexturerImage`,e),this.frame=null,this.frameWidth=0,this.frameHeight=0,this.uvSource=null},run:function(e,t,n){this.onRunBegin(e);var r=t.frame;if(this.frame=r,this.frameWidth=r.cutWidth,this.frameHeight=r.cutHeight,this.uvSource=r,t.isCropped){var i=t._crop;this.uvSource=i,(i.flipX!==t.flipX||i.flipY!==t.flipY)&&t.frame.updateCropUVs(i,t.flipX,t.flipY),this.frameWidth=i.width,this.frameHeight=i.height}var a=r.source.resolution;this.frameWidth/=a,this.frameHeight/=a,this.onRunEnd(e)}})})),$n=e(((e,t)=>{var n=A(),r=x(),i=Q();t.exports=new r({Extends:i,initialize:function(e){i.call(this,`TexturerTileSprite`,e),this.frame=null,this.uvMatrix=new n},run:function(e,t,n){this.onRunBegin(e);var r=t.frame;if(this.frame=r,t.isCropped){var i=t._crop;(i.flipX!==t.flipX||i.flipY!==t.flipY)&&t.frame.updateCropUVs(i,t.flipX,t.flipY)}this.uvMatrix.loadIdentity(),this.uvMatrix.scale(1/r.width,1/r.height),this.uvMatrix.translate(t.tilePositionX,t.tilePositionY),this.uvMatrix.scale(1/t.tileScaleX,1/t.tileScaleY),this.uvMatrix.rotate(-t.tileRotation),this.uvMatrix.setQuad(0,0,t.width,t.height),this.onRunEnd(e)}})})),er=e(((e,t)=>{var n=A(),r=x(),i=C(),a=Q();t.exports=new r({Extends:a,initialize:function(e,t){t=i(t||{},this.defaultConfig),a.call(this,t.name,e),this.quad=new Float32Array(8),this._spriteMatrix=new n,this._calcMatrix=new n},defaultConfig:{name:`TransformerImage`,role:`Transformer`},run:function(e,t,n,r,i){this.onRunBegin(e);var a=n.frame,o=n.uvSource,s=o.x,c=o.y,l=t.displayOriginX,u=t.displayOriginY,d=-l+s,f=-u+c,p=a.customPivot,m=1,h=1;t.flipX&&(p||(d+=-a.realWidth+l*2),m=-1),t.flipY&&(p||(f+=-a.realHeight+u*2),h=-1);var g=e.camera,_=this._spriteMatrix,v=this._calcMatrix.copyWithScrollFactorFrom(g.getViewMatrix(!e.useCanvas),g.scrollX,g.scrollY,t.scrollFactorX,t.scrollFactorY);r&&v.multiply(r),_.applyITRS(t.x,t.y,t.rotation,t.scaleX*m,t.scaleY*h),v.multiply(_),v.setQuad(d,f,d+n.frameWidth,f+n.frameHeight,this.quad);var y=v.matrix,b=y[0]===1&&y[1]===0&&y[2]===0&&y[3]===1;if(t.willRoundVertices(g,b)){var x=this.quad;x[0]=Math.round(x[0]),x[1]=Math.round(x[1]),x[2]=Math.round(x[2]),x[3]=Math.round(x[3]),x[4]=Math.round(x[4]),x[5]=Math.round(x[5]),x[6]=Math.round(x[6]),x[7]=Math.round(x[7])}this.onRunEnd(e)}})})),tr=e(((e,t)=>{var n=A(),r=x(),i=C(),a=Q();t.exports=new r({Extends:a,initialize:function(e,t){t=i(t||{},this.defaultConfig),a.call(this,t.name,e),this._spriteMatrix=new n,this.quad=this._spriteMatrix.quad},defaultConfig:{name:`TransformerStamp`,role:`Transformer`},run:function(e,t,n,r,i){this.onRunBegin(e);var a=n.frame,o=n.uvSource,s=o.x,c=o.y,l=t.displayOriginX,u=t.displayOriginY,d=-l+s,f=-u+c,p=a.customPivot,m=1,h=1;t.flipX&&(p||(d+=-a.realWidth+l*2),m=-1),t.flipY&&(p||(f+=-a.realHeight+u*2),h=-1);var g=t.x,_=t.y,v=this._spriteMatrix;v.applyITRS(g,_,t.rotation,t.scaleX*m,t.scaleY*h);var y=v.matrix;this.onlyTranslate=y[0]===1&&y[1]===0&&y[2]===0&&y[3]===1,v.setQuad(d,f,d+n.frameWidth,f+n.frameHeight);var b=v.matrix,x=b[0]===1&&b[1]===0&&b[2]===0&&b[3]===1;if(t.willRoundVertices(e.camera,x)){var S=this.quad;S[0]=Math.round(S[0]),S[1]=Math.round(S[1]),S[2]=Math.round(S[2]),S[3]=Math.round(S[3]),S[4]=Math.round(S[4]),S[5]=Math.round(S[5]),S[6]=Math.round(S[6]),S[7]=Math.round(S[7])}this.onRunEnd(e)}})})),nr=e(((e,t)=>{var n=x(),r=A(),i=er();t.exports=new n({Extends:i,initialize:function(e,t){i.call(this,e,t),this._layerMatrix=new r,this._layer=null},setupLayer:function(e,t,n){var r=e.camera,i=this._layerMatrix;i.copyWithScrollFactorFrom(r.getViewMatrix(!e.useCanvas),r.scrollX,r.scrollY,t.scrollFactorX,t.scrollFactorY),n&&i.multiply(n),this._layer=t},endLayer:function(){this._layer=null},defaultConfig:{name:`TransformerTile`,role:`Transformer`},run:function(e,t,n,r,i){this.onRunBegin(e);var a=e.camera,o=this._calcMatrix,s=this._spriteMatrix;this._layer===t?o.copyFrom(this._layerMatrix):(o.copyWithScrollFactorFrom(a.getViewMatrix(!e.useCanvas),a.scrollX,a.scrollY,t.scrollFactorX,t.scrollFactorY),r&&o.multiply(r));var c=n.frameWidth,l=n.frameHeight,u=c,d=l,f=c/2,p=l/2,m=t.scaleX,h=t.scaleY,g=t.gidMap[i.index],_=g.tileOffset.x,v=g.tileOffset.y,y=t.x+i.pixelX*m+(f*m-_),b=t.y+i.pixelY*h+(p*h-v),x=-f,S=-p;i.flipX&&(u*=-1,x+=c),i.flipY&&(d*=-1,S+=l),i.rotation===0?(o.translate(y,b),o.scale(m,h)):(s.applyITRS(y,b,i.rotation,m,h),o.multiply(s)),o.setQuad(x,S,x+u,S+d,this.quad);var C=o.matrix,w=C[0]===1&&C[1]===0&&C[2]===0&&C[3]===1;if(t.willRoundVertices(a,w)){var T=this.quad;T[0]=Math.round(T[0]),T[1]=Math.round(T[1]),T[2]=Math.round(T[2]),T[3]=Math.round(T[3]),T[4]=Math.round(T[4]),T[5]=Math.round(T[5]),T[6]=Math.round(T[6]),T[7]=Math.round(T[7])}this.onRunEnd(e)}})})),rr=e(((e,t)=>{var n=x(),r=er();t.exports=new n({Extends:r,initialize:function(e,t){r.call(this,e,t)},defaultConfig:{name:`TransformerTileSprite`,role:`Transformer`},run:function(e,t,n,r,i){this.onRunBegin(e);var a=t.width,o=t.height,s=t.displayOriginX,c=t.displayOriginY,l=-s,u=-c,d=1,f=1;t.flipX&&(l+=-a+s*2,d=-1),t.flipY&&(u+=-o+c*2,f=-1);var p=t.x,m=t.y,h=e.camera,g=this._calcMatrix,_=this._spriteMatrix;g.copyWithScrollFactorFrom(h.getViewMatrix(!e.useCanvas),h.scrollX,h.scrollY,t.scrollFactorX,t.scrollFactorY),r&&g.multiply(r),_.applyITRS(p,m,t.rotation,t.scaleX*d,t.scaleY*f),g.multiply(_),g.setQuad(l,u,l+a,u+o,this.quad);var v=g.matrix,y=v[0]===1&&v[1]===0&&v[2]===0&&v[3]===1;if(t.willRoundVertices(h,y)){var b=this.quad;b[0]=Math.round(b[0]),b[1]=Math.round(b[1]),b[2]=Math.round(b[2]),b[3]=Math.round(b[3]),b[4]=Math.round(b[4]),b[5]=Math.round(b[5]),b[6]=Math.round(b[6]),b[7]=Math.round(b[7])}this.onRunEnd(e)}})})),ir=e(((e,t)=>{var n=A(),r=x(),i=C(),a=Q();t.exports=new r({Extends:a,initialize:function(e,t){t=i(t||{},this.defaultConfig),a.call(this,t.name,e),this._spriteMatrix=new n,this._calcMatrix=new n,this._roundVertices=!1},defaultConfig:{name:`TransformerVertex`,role:`Transformer`},run:function(e,t,n,r){this.onRunBegin(e),this.setupMatrix(e,t,n),this.transformVertex(r),this.onRunEnd(e)},setupMatrix:function(e,t,n){var r=e.camera,i=this._spriteMatrix,a=this._calcMatrix.copyWithScrollFactorFrom(r.getViewMatrix(!e.useCanvas),r.scrollX,r.scrollY,t.scrollFactorX,t.scrollFactorY);n&&a.multiply(n),i.applyITRS(t.x,t.y,t.rotation,t.scaleX,t.scaleY),a.multiply(i);var o=a.matrix,s=o[0]===1&&o[1]===0&&o[2]===0&&o[3]===1;return this._roundVertices=t.willRoundVertices(r,s),a},transformVertex:function(e){return this._calcMatrix.transformPoint(e.x,e.y,e),this._roundVertices&&(e.x=Math.round(e.x),e.y=Math.round(e.y)),e}})})),ar=e(((e,t)=>{var n=x(),r=Q();t.exports=new n({Extends:r,initialize:function(e){r.call(this,`YieldContext`,e),this._state={blend:this.manager.renderer.blendModes[0],vao:null}},run:function(e){this.onRunBegin(e);var t=this.manager,n=t.renderer;t.startStandAloneRender(),n.glWrapper.update(this._state),n.glTextureUnits.unbindAllUnits(),this.onRunEnd(e)}})})),or=e(((e,t)=>{var n=ue(),r=x(),i=Te(),a=Be(),o=$(),s=Ye(),c=yt(),l=bt(),u=Ot(),d=kt(),f=Pt(),p=Ft(),m=Dt(),h=It(),g=Lt(),_=Rt(),v=zt(),y=Bt(),b=Vt(),S=Ht(),C=Wt(),w=Kt(),T=Jt(),E=Yt(),D=Zt(),O=$t(),k=tn(),A=rn(),j=on(),M=cn(),N=un(),P=fn(),F=hn(),I=_n(),L=yn(),R=xn(),z=Cn(),B=Tn(),V=En(),ee=On(),H=An(),U=jn(),W=Nn(),G=Fn(),te=Ln(),K=zn(),q=Bn(),ne=Vn(),re=Hn(),ie=Wn(),ae=Un(),oe=Gn(),se=Xn(),ce=Zn(),J=Qn(),le=$n(),Y=er(),X=tr(),de=nr(),fe=rr(),Z=ir(),pe=ar();t.exports=new r({Extends:n,initialize:function(e){n.call(this),this.renderer=e;var t=e.game;this.maxParallelTextureUnits=t.config.autoMobileTextures&&!t.device.os.desktop?1:e.maxTextures,this._nodes={},this._nodeConstructors={BaseFilter:a,BaseFilterShader:o,BatchHandlerPointLight:s,BatchHandlerQuad:c,BatchHandlerQuadSingle:l,BatchHandlerShape:u,BatchHandlerStrip:d,BatchHandlerTileSprite:f,BatchHandlerTri:p,BatchHandlerTriFlat:m,Camera:h,DrawLine:g,DynamicTextureHandler:_,FillCamera:v,FillPath:y,FillRect:b,FillTri:S,FilterBarrel:C,FilterBlend:w,FilterBlocky:T,FilterBlur:E,FilterBlurHigh:D,FilterBlurLow:O,FilterBlurMed:k,FilterBokeh:A,FilterColorMatrix:j,FilterCombineColorMatrix:M,FilterDisplacement:N,FilterGlow:P,FilterGradientMap:F,FilterImageLight:I,FilterKey:L,FilterMask:R,FilterNormalTools:z,FilterPanoramaBlur:B,FilterParallelFilters:V,FilterPixelate:ee,FilterQuantize:H,FilterSampler:U,FilterShadow:W,FilterThreshold:G,FilterVignette:te,FilterWipe:K,ListCompositor:q,RebindContext:ne,StrokePath:re,SubmitterMeshToQuad:ie,SubmitterQuad:ae,SubmitterTile:oe,SubmitterTilemapGPULayer:se,SubmitterTileSprite:ce,TexturerImage:J,TexturerTileSprite:le,TransformerImage:Y,TransformerStamp:X,TransformerTile:de,TransformerTileSprite:fe,TransformerVertex:Z,YieldContext:pe},Object.entries(t.config.renderNodes).forEach(function(e){var t=e[0],n=e[1];this.addNodeConstructor(t,n)},this),this.currentBatchNode=null,this.currentBatchDrawingContext=null,this.debug=!1,this.debugGraph=null,this.currentDebugNode=null},addNode:function(e,t){if(this._nodes[e])throw Error(`node `+e+` already exists.`);this._nodes[e]=t,this.debug&&t.setDebug(!0)},addNodeConstructor:function(e,t){if(this._nodeConstructors[e])throw Error(`node constructor `+e+` already exists.`);this._nodeConstructors[e]=t},getNode:function(e){if(this._nodes[e])return this._nodes[e];if(this._nodeConstructors[e]){var t=new this._nodeConstructors[e](this);return this.addNode(e,t),t}return null},hasNode:function(e,t){return!!this._nodes[e]||!t&&!!this._nodeConstructors[e]},setCurrentBatchNode:function(e,t){this.currentBatchNode!==e&&(this.currentBatchNode!==null&&this.currentBatchNode.run(this.currentBatchDrawingContext),this.currentBatchNode=e,this.currentBatchDrawingContext=e?t:null)},setMaxParallelTextureUnits:function(e){this.maxParallelTextureUnits=Math.max(1,Math.min(e,this.renderer.maxTextures)),this.emit(i.SET_PARALLEL_TEXTURE_UNITS,this.maxParallelTextureUnits)},finishBatch:function(){this.currentBatchNode!==null&&this.setCurrentBatchNode(null)},startStandAloneRender:function(){this.finishBatch()},setDebug:function(e){for(var t in this.debug=e,this._nodes)this._nodes[t].setDebug(e);e&&(this.debugGraph=null,this.currentDebugNode=null,this.pushDebug(`[Render Tree Root]`),this.renderer.once(i.POST_RENDER,function(){this.setDebug(!1)},this))},pushDebug:function(e){if(this.debug){var t={name:e,children:[],parent:this.currentDebugNode};this.debugGraph?this.currentDebugNode.children.push(t):this.debugGraph=t,this.currentDebugNode=t}},popDebug:function(){this.debug&&(this.currentDebugNode=this.currentDebugNode.parent?this.currentDebugNode.parent:null)},debugToString:function(){var e=0,t=this.debugGraph;function n(e){return`  `.repeat(e)}function r(e,t){for(var i=n(t)+e.name+`
`,a=0;a<e.children.length;a++)i+=r(e.children[a],t+1);return i}return r(t,e)}})})),sr=e(((e,t)=>{var n=x(),r=ke();t.exports=new n({initialize:function(e,t,n){this.renderer=e,this.maxAge=t,this.maxPoolSize=n,this.agePool=[],this.sizePool={}},add:function(e){if(this.agePool.indexOf(e)===-1){var t=e.width+`x`+e.height;this.sizePool[t]?this.sizePool[t].push(e):this.sizePool[t]=[e],this.agePool.push(e)}},get:function(e,t){var n,i,a=this.renderer;e===void 0&&(e=a.width),t===void 0&&(t=a.height);var o=a.getMaxTextureSize();e>o&&(e=o),t>o&&(t=o);var s=e+`x`+t,c=this.sizePool[s];if(c&&c.length>0)return n=c.pop(),i=this.agePool.indexOf(n),this.agePool.splice(i,1),n;if(this.agePool.length>0){var l=Date.now(),u=this.maxAge;if(n=this.agePool[0],l-n.lastUsed>u){this.agePool.shift();var d=n.width+`x`+n.height;return c=this.sizePool[d],i=c.indexOf(n),c.splice(i,1),n.resize(e,t),n}}return this.agePool.length<this.maxPoolSize?n=new r(a,{autoClear:!0,pool:this,width:e,height:t}):(n=this.agePool.shift())?(c=this.sizePool[s],i=c.indexOf(n),c.splice(i,1),n.resize(e,t),n):n=new r(a,{autoClear:!0,pool:this,width:e,height:t})},setMaxAge:function(e){this.maxAge=e},setMaxPoolSize:function(e){this.maxPoolSize=e},clear:function(){for(var e=0;e<this.agePool.length;e++)this.agePool[e].destroy();this.sizePool={},this.agePool.length=0},prune:function(){var e=this.sizePool,t=this.agePool,n=t.length-this.maxPoolSize;if(n>0)for(var r=t.splice(0,n),i=0;i<n;i++){var a=r[i],o=e[a.width+`x`+a.height],s=o.indexOf(a);o.splice(s,1),a.destroy()}}})})),cr=e(((e,t)=>{t.exports=new(x())({initialize:function(e){this.renderer=e,this.programs={},this._baseShaders=new Map,this._baseKeys=new Set},has:function(e){return this.programs[e]!==void 0},getShaderProgram:function(e,t,n){var r=this.getKey(e,t,n),i=this.programs[r];return i||=this.createShaderProgram(r,e,t,n)},getBaseKey:function(e){var t=e.name,n=e.vertexShader,r=e.fragmentShader,i=this._baseShaders.get(t);i||(i=[],this._baseShaders.set(t,i));for(var a=0;a<i.length;a++){var o=i[a];if(o.vertexShader===n&&o.fragmentShader===r)return o.key}for(var s=this._baseKeys,c=t,l=Math.max(1,i.length);s.has(c);)c=t+`_`+l,l++;return s.add(c),i.push({vertexShader:n,fragmentShader:r,key:c}),c},getKey:function(e,t,n){var r=this.getBaseKey(e);if(t&&t.length>0){r+=`_`;for(var i=0;i<t.length;i++){var a=t[i];a.disable||(r+=`_`+a.name)}}return n&&n.length>0&&(r+=`__`,r+=n.sort().join(`_`)),r},createShaderProgram:function(e,t,n,r){var i=t.vertexShader,a=t.fragmentShader;if(i=i.replace(/\r/g,``),a=a.replace(/\r/g,``),n){for(var o,s,c={},l=0;l<n.length;l++){var u=n[l];if(!u.disable)for(o in u.additions)s=u.additions[o],s=s.replace(/\r/g,``),c[o]||(c[o]=``),c[o]+=s+`
`}for(o in c){var d=`#pragma phaserTemplate(`+o+`)
`;s=c[o],i=i.replace(d,s),a=a.replace(d,s)}}if(r){var f=``,p=/[^a-zA-Z0-9]/g;for(l=0;l<r.length;l++){var m=r[l].toUpperCase().replace(p,`_`);f+=`#define FEATURE_`+m+`
`}i=i.replace(`#pragma phaserTemplate(features)`,f),a=a.replace(`#pragma phaserTemplate(features)`,f)}i=i.replace(`#pragma phaserTemplate(shaderName)`,`#define SHADER_NAME `+e+`__VERTEX`),a=a.replace(`#pragma phaserTemplate(shaderName)`,`#define SHADER_NAME `+e+`__FRAGMENT`);var h=/\s*#pragma phaserTemplate\(.*/g;i=i.replace(h,``),a=a.replace(h,``);var g=this.renderer.createProgram(i,a);return this.programs[e]=g,g}})})),lr=e(((e,t)=>{var n=b(),i=O(),a=x(),o=_(),s=ue(),c=Te(),l=r(),u=ee(),d=I(),f=T(),p=ke(),m=J(),h=G(),g=Z(),v=Ae(),y=je(),S=Ne(),C=Pe(),w=Fe(),E=fe(),D=Ie(),k=Le(),A=Re(),j=ze(),M=Me(),N=or(),P=sr(),F=cr();t.exports=new a({Extends:s,initialize:function(e){s.call(this);var t=e.config,n={alpha:t.transparent,desynchronized:t.desynchronized,depth:!0,antialias:t.antialiasGL,premultipliedAlpha:t.premultipliedAlpha,stencil:t.stencil,failIfMajorPerformanceCaveat:t.failIfMajorPerformanceCaveat,powerPreference:t.powerPreference,preserveDrawingBuffer:t.preserveDrawingBuffer,willReadFrequently:!1};this.config={clearBeforeRender:t.clearBeforeRender,antialias:t.antialias,alphaStrategy:t.alphaStrategy,stencil:t.stencil,stencilAlphaStrategy:t.stencilAlphaStrategy,backgroundColor:t.backgroundColor,contextCreation:n,roundPixels:t.roundPixels,pathDetailThreshold:t.pathDetailThreshold,sdfShapes:t.sdfShapes,maxTextures:t.maxTextures,maxTextureSize:t.maxTextureSize,batchSize:t.batchSize,maxLights:t.maxLights,mipmapFilter:t.mipmapFilter,mipmapRegeneration:t.mipmapRegeneration},this.game=e,this.type=o.WEBGL,this.renderNodes=null,this.cameraRenderNode=null,this.shaderProgramFactory=new F(this),this.width=0,this.height=0,this.canvas=e.canvas,this.blendModes=[],this.contextLost=!1,this.snapshotState={x:0,y:0,width:1,height:1,getPixel:!1,callback:null,type:`image/png`,encoder:.92,isFramebuffer:!1,bufferWidth:0,bufferHeight:0,unpremultiplyAlpha:!0},this.maxTextures=0,this.textureUnitIndices=[],this.glBufferWrappers=[],this.glProgramWrappers=[],this.glTextureWrappers=[],this.glFramebufferWrappers=[],this.glVAOWrappers=[],this.genericQuadIndexBuffer=null,this.baseDrawingContext=null,this.currentViewCamera=null,this.drawingContextPool=new P(this,1e3,1024),this.contextLostHandler=f,this.contextRestoredHandler=f,this.previousContextLostHandler=f,this.previousContextRestoredHandler=f,this.gl=null,this.glWrapper=null,this.glTextureUnits=null,this.supportedExtensions=null,this.instancedArraysExtension=null,this.parallelShaderCompileExtension=null,this.standardDerivativesExtension=null,this.vaoExtension=null,this.extensions={},this.glFormats,this.compression,this.drawingBufferHeight=0,this.blankTexture=null,this.normalTexture=null,this.whiteTexture=null,this.shaderSetters=null,this.mipmapFilter=null,this.isBooted=!1,this.projectionMatrix,this.projectionWidth=0,this.projectionHeight=0,this.projectionFlipY=!1,this.spector=null,this._debugCapture=!1,this.init(this.config)},init:function(e){var t,n=this.game,r=this.canvas,i=e.backgroundColor;if(t=n.config.context?n.config.context:r.getContext(`webgl`,e.contextCreation)||r.getContext(`experimental-webgl`,e.contextCreation),!t||t.isContextLost())throw this.contextLost=!0,Error(`WebGL unsupported`);this.gl=t,this.setExtensions(),this.setContextHandlers(),n.context=t;for(var a=0;a<=27;a++)this.blendModes.push(j.createCombined(this));for(this.blendModes[1].func=[t.ONE,t.DST_ALPHA,t.ONE,t.DST_ALPHA],this.blendModes[2].func=[t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA],this.blendModes[3].func=[t.ONE,t.ONE_MINUS_SRC_COLOR,t.ONE,t.ONE_MINUS_SRC_COLOR],this.blendModes[17].equation=[t.FUNC_REVERSE_SUBTRACT,t.FUNC_REVERSE_SUBTRACT],this.blendModes[17].func=[t.ZERO,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE_MINUS_SRC_ALPHA],this.glFormats=[t.BYTE,t.SHORT,t.UNSIGNED_BYTE,t.UNSIGNED_SHORT,t.FLOAT],this.shaderSetters=new w(this),e.maxTextures&&e.maxTextures!==-1||(e.maxTextures=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)),e.maxTextureSize||=t.getParameter(t.MAX_TEXTURE_SIZE),this.compression=this.getCompressedTextures(),this.glWrapper=new S(this),this.glWrapper.update(void 0,!0),t.clearColor(i.redGL,i.greenGL,i.blueGL,i.alphaGL),t.clear(t.COLOR_BUFFER_BIT),[`NEAREST`,`LINEAR`,`NEAREST_MIPMAP_NEAREST`,`LINEAR_MIPMAP_NEAREST`,`NEAREST_MIPMAP_LINEAR`,`LINEAR_MIPMAP_LINEAR`].indexOf(e.mipmapFilter)!==-1&&(this.mipmapFilter=t[e.mipmapFilter]),this.maxTextures=g.checkShaderMax(t,e.maxTextures),a=0;a<this.maxTextures;a++)this.textureUnitIndices.push(a);return this.glTextureUnits=new D(this),this.projectionMatrix=new d().identity(),n.textures.once(h.READY,this.boot,this),this},boot:function(){var e=this.game,t=this.gl,n=e.scale.baseSize,r=n.width,i=n.height;this.width=r,this.height=i,this.isBooted=!0,this.glWrapper.updateVAO({vao:null}),this.genericQuadIndexBuffer=this.createIndexBuffer(new Uint16Array([0,1,2,3]),t.STATIC_DRAW),this.renderNodes=new N(this),this.cameraRenderNode=this.renderNodes.getNode(`Camera`),this.blankTexture=e.textures.getFrame(`__DEFAULT`).glTexture,this.normalTexture=e.textures.getFrame(`__NORMAL`).glTexture,this.whiteTexture=e.textures.getFrame(`__WHITE`).glTexture,this.baseDrawingContext=new p(this,{autoClear:!0,useCanvas:!0,clearColor:[this.config.backgroundColor.redGL,this.config.backgroundColor.greenGL,this.config.backgroundColor.blueGL,this.config.backgroundColor.alphaGL]}),this.on(c.RESIZE,this.baseDrawingContext.resize,this.baseDrawingContext),e.scale.on(m.RESIZE,this.onResize,this),this.resize(r,i)},setExtensions:function(){var e=this.gl,t=this.game,n=e.getSupportedExtensions();this.supportedExtensions=n;var r=`ANGLE_instanced_arrays`;if(this.instancedArraysExtension=n.indexOf(r)>-1?e.getExtension(r):null,t.config.skipUnreadyShaders){var i=`KHR_parallel_shader_compile`;this.parallelShaderCompileExtension=n.indexOf(i)>-1?e.getExtension(i):null,this.parallelShaderCompileExtension||(t.config.skipUnreadyShaders=!1)}var a=`OES_vertex_array_object`;this.vaoExtension=n.indexOf(a)>-1?e.getExtension(a):null;var o=`OES_standard_derivatives`;if(this.standardDerivativesExtension=n.indexOf(o)>-1?e.getExtension(o):null,e instanceof WebGLRenderingContext){if(this.instancedArraysExtension)e.vertexAttribDivisor=this.instancedArraysExtension.vertexAttribDivisorANGLE.bind(this.instancedArraysExtension),e.drawArraysInstanced=this.instancedArraysExtension.drawArraysInstancedANGLE.bind(this.instancedArraysExtension),e.drawElementsInstanced=this.instancedArraysExtension.drawElementsInstancedANGLE.bind(this.instancedArraysExtension);else throw Error(`ANGLE_instanced_arrays extension not supported. Required for rendering.`);if(this.vaoExtension)e.createVertexArray=this.vaoExtension.createVertexArrayOES.bind(this.vaoExtension),e.bindVertexArray=this.vaoExtension.bindVertexArrayOES.bind(this.vaoExtension),e.deleteVertexArray=this.vaoExtension.deleteVertexArrayOES.bind(this.vaoExtension),e.isVertexArray=this.vaoExtension.isVertexArrayOES.bind(this.vaoExtension);else throw Error(`OES_vertex_array_object extension not supported. Required for rendering.`);if(this.standardDerivativesExtension)e.FRAGMENT_SHADER_DERIVATIVE_HINT=this.standardDerivativesExtension.FRAGMENT_SHADER_DERIVATIVE_HINT_OES;else if(t.config.smoothPixelArt)throw Error(`OES_standard_derivatives extension not supported. Cannot use smoothPixelArt.`)}},setContextHandlers:function(e,t){this.previousContextLostHandler&&this.canvas.removeEventListener(`webglcontextlost`,this.previousContextLostHandler,!1),this.previousContextRestoredHandler&&this.canvas.removeEventListener(`webglcontextrestored`,this.previousContextRestoredHandler,!1),this.contextLostHandler=typeof e==`function`?e.bind(this):this.dispatchContextLost.bind(this),this.contextRestoredHandler=typeof t==`function`?t.bind(this):this.dispatchContextRestored.bind(this),this.canvas.addEventListener(`webglcontextlost`,this.contextLostHandler,!1),this.canvas.addEventListener(`webglcontextrestored`,this.contextRestoredHandler,!1),this.previousContextLostHandler=this.contextLostHandler,this.previousContextRestoredHandler=this.contextRestoredHandler},dispatchContextLost:function(e){this.contextLost=!0,console&&console.warn(`WebGL Context lost. Renderer disabled`),this.emit(c.LOSE_WEBGL,this),this.game.events.emit(l.CONTEXT_LOST,this),e.preventDefault()},dispatchContextRestored:function(e){if(this.gl.isContextLost())console&&console.log(`WebGL Context restored, but context is still lost`);else{this.setExtensions(),this.glWrapper.update(M.getDefault(this),!0),this.glTextureUnits.init(),this.compression=this.getCompressedTextures();var t=function(e){e.createResource()};n(this.glTextureWrappers,t),n(this.glBufferWrappers,t),n(this.glFramebufferWrappers,t),n(this.glProgramWrappers,t),n(this.glVAOWrappers,t),this.glTextureUnits.bindUnits(this.glTextureUnits.units,!0),this.resize(this.game.scale.baseSize.width,this.game.scale.baseSize.height),this.contextLost=!1,console&&console.warn(`WebGL Context restored. Renderer running again.`),this.emit(c.RESTORE_WEBGL,this),e.preventDefault()}},captureFrame:function(e,t){e===void 0&&(e=!1),t===void 0&&(t=!1)},captureNextFrame:function(){},getFps:function(){},log:function(){},startCapture:function(e,t,n){e===void 0&&(e=0),t===void 0&&(t=!1),n===void 0&&(n=!1)},stopCapture:function(){},onCapture:function(e){},onResize:function(e,t){(t.width!==this.width||t.height!==this.height)&&this.resize(t.width,t.height)},resize:function(e,t){var n=this.gl;return this.width=e,this.height=t,this.setProjectionMatrix(e,t),this.drawingBufferHeight=n.drawingBufferHeight,this.glWrapper.update({scissor:{box:[0,n.drawingBufferHeight-t,e,t]},viewport:[0,0,e,t]}),this.emit(c.RESIZE,e,t),this},getCompressedTextures:function(){var e=`WEBGL_compressed_texture_`,t=`WEBKIT_`+e,n=`EXT_texture_compression_`,r=function(r,i){var a=r.getExtension(e+i)||r.getExtension(t+i)||r.getExtension(n+i);if(a){var o={};for(var s in a)o[a[s]]=s;return o}},i=this.gl;return{ETC:r(i,`etc`),ETC1:r(i,`etc1`),ATC:r(i,`atc`),ASTC:r(i,`astc`),BPTC:r(i,`bptc`),RGTC:r(i,`rgtc`),PVRTC:r(i,`pvrtc`),S3TC:r(i,`s3tc`),S3TCSRGB:r(i,`s3tc_srgb`),IMG:!0}},getCompressedTextureName:function(e,t){var n=this.compression[e.toUpperCase()];return n&&typeof n==`object`&&t in n?n[t]:null},supportsCompressedTexture:function(e,t){var n=this.compression[e.toUpperCase()];return n?!t||t in n:!1},getAspectRatio:function(){return this.width/this.height},setProjectionMatrix:function(e,t,n){return(e!==this.projectionWidth||t!==this.projectionHeight||n!==this.projectionFlipY)&&(this.projectionWidth=e,this.projectionHeight=t,this.projectionFlipY=!!n,n?this.projectionMatrix.ortho(0,e,0,t,-1e3,1e3):this.projectionMatrix.ortho(0,e,t,0,-1e3,1e3)),this},setProjectionMatrixFromDrawingContext:function(e){return this.setProjectionMatrix(e.width,e.height,!1)},resetProjectionMatrix:function(){return this.setProjectionMatrix(this.width,this.height)},hasExtension:function(e){return this.supportedExtensions?this.supportedExtensions.indexOf(e)!==-1:!1},getExtension:function(e){return this.hasExtension(e)?(e in this.extensions||(this.extensions[e]=this.gl.getExtension(e)),this.extensions[e]):null},addBlendMode:function(e,t){return this.blendModes.push(j.createCombined(this,!0,void 0,t,e[0],e[1]))-1},updateBlendMode:function(e,t,n){if(e>17&&this.blendModes[e]){var r=this.blendModes[e];r.func=t.length===2?[t[0],t[1],t[0],t[1]]:[t[0],t[1],t[2],t[3]],r.equation=typeof n==`number`?[n,n]:[n[0],n[1]]}return this},removeBlendMode:function(e){return e>17&&this.blendModes[e]&&this.blendModes.splice(e,1),this},clearFramebuffer:function(e,t,n){var r=this.gl,i=0;e&&(this.glWrapper.updateColorClearValue({colorClearValue:e}),i|=r.COLOR_BUFFER_BIT),t!==void 0&&(this.glWrapper.updateStencilClear({stencil:{clear:t}}),i|=r.STENCIL_BUFFER_BIT),n!==void 0&&(i|=r.DEPTH_BUFFER_BIT),r.clear(i)},createTextureFromSource:function(e,t,n,r,i,a){i===void 0&&(i=!1);var s=this.gl,c=s.NEAREST,l=s.NEAREST,d=s.CLAMP_TO_EDGE;t=e?e.width:t,n=e?e.height:n;var f=u(t,n);if(f&&!i&&(d=s.REPEAT),r===o.ScaleModes.LINEAR&&this.config.antialias){var p=e&&e.compressed,m=!p&&f||p&&e.mipmaps.length>1;c=this.mipmapFilter&&m?this.mipmapFilter:s.LINEAR,l=s.LINEAR}return!e&&typeof t==`number`&&typeof n==`number`?this.createTexture2D(0,c,l,d,d,s.RGBA,null,t,n,void 0,void 0,a):this.createTexture2D(0,c,l,d,d,s.RGBA,e,void 0,void 0,void 0,void 0,a)},createTexture2D:function(e,t,n,r,i,a,o,s,c,l,u,d){typeof s!=`number`&&(s=o?o.width:1),typeof c!=`number`&&(c=o?o.height:1);var f=new E(this,e,t,n,r,i,a,o,s,c,l,u,d);return this.glTextureWrappers.push(f),f},createFramebuffer:function(e,t,n){!Array.isArray(e)&&e!==null&&(e=[e]);var r=new k(this,e,t,n);return this.glFramebufferWrappers.push(r),r},createProgram:function(e,t){var n=new C(this,e,t);return this.glProgramWrappers.push(n),n},createVertexBuffer:function(e,t){var n=this.gl,r=new y(this,e,n.ARRAY_BUFFER,t);return this.glBufferWrappers.push(r),r},createIndexBuffer:function(e,t){var n=this.gl,r=new y(this,e,n.ELEMENT_ARRAY_BUFFER,t);return this.glBufferWrappers.push(r),r},createVAO:function(e,t,n){var r=new A(this,e,t,n);return this.glVAOWrappers.push(r),r},deleteTexture:function(e){if(e)return i(this.glTextureWrappers,e),e.destroy(),this},deleteFramebuffer:function(e){return e&&(i(this.glFramebufferWrappers,e),e.destroy()),this},deleteProgram:function(e){return e&&(i(this.glProgramWrappers,e),e.destroy()),this},deleteBuffer:function(e){return e&&(i(this.glBufferWrappers,e),e.destroy()),this},preRender:function(){if(!this.contextLost){this.emit(c.PRE_RENDER_CLEAR);var e=this.baseDrawingContext;if(this.config.clearBeforeRender){var t=this.config.backgroundColor;e.setClearColor(t.redGL,t.greenGL,t.blueGL,t.alphaGL),e.setAutoClear(!0,!0,!0)}else e.setAutoClear(!1,!1,!1);e.use(),this.emit(c.PRE_RENDER)}},render:function(e,t,n){this.contextLost||(this.emit(c.RENDER,e,n),this.currentViewCamera=n,this.cameraRenderNode.run(this.baseDrawingContext,t,n),this.currentViewCamera=null)},postRender:function(){if(this.baseDrawingContext.release(),!this.contextLost){this.emit(c.POST_RENDER);var e=this.snapshotState;e.callback&&=(v(this.gl,e),null)}},drawElements:function(e,t,n,r,i,a,o){var s=this.gl;e.beginDraw(),n.bind(),r.bind(),this.glTextureUnits.bindUnits(t),s.drawElements(o||s.TRIANGLE_STRIP,i,s.UNSIGNED_SHORT,a)},drawInstancedArrays:function(e,t,n,r,i,a,o,s){var c=this.gl;e.beginDraw(),n.bind(),r.bind(),this.glTextureUnits.bindUnits(t),c.drawArraysInstanced(s||c.TRIANGLE_STRIP,i,a,o)},snapshot:function(e,t,n){return this.snapshotArea(0,0,this.gl.drawingBufferWidth,this.gl.drawingBufferHeight,e,t,n)},snapshotArea:function(e,t,n,r,i,a,o){var s=this.snapshotState;return s.callback=i,s.type=a,s.encoder=o,s.getPixel=!1,s.x=e,s.y=t,s.width=n,s.height=r,s.unpremultiplyAlpha=this.game.config.premultipliedAlpha,this},snapshotPixel:function(e,t,n){return this.snapshotArea(e,t,1,1,n),this.snapshotState.getPixel=!0,this},snapshotFramebuffer:function(e,t,n,r,i,a,o,s,c,l,u){i===void 0&&(i=!1),a===void 0&&(a=0),o===void 0&&(o=0),s===void 0&&(s=t),c===void 0&&(c=n),l===`pixel`&&(i=!0,l=`image/png`),this.snapshotArea(a,o,s,c,r,l,u);var d=this.snapshotState;return d.getPixel=i,d.isFramebuffer=!0,d.bufferWidth=t,d.bufferHeight=n,d.width=Math.min(d.width,t),d.height=Math.min(d.height,n),this.glWrapper.updateBindingsFramebuffer({bindings:{framebuffer:e}}),v(this.gl,d),d.callback=null,d.isFramebuffer=!1,this},canvasToTexture:function(e,t,n,r){n===void 0&&(n=!1),r===void 0&&(r=!0);var i=this.gl,a=i.NEAREST,o=i.NEAREST,s=e.width,c=e.height,l=i.CLAMP_TO_EDGE,d=u(s,c);return!n&&d&&(l=i.REPEAT),this.config.antialias&&(a=d&&this.mipmapFilter?this.mipmapFilter:i.LINEAR,o=i.LINEAR),t?(t.update(e,s,c,r,l,l,a,o,t.format),t):this.createTexture2D(0,a,o,l,l,i.RGBA,e,s,c,!0,!1,r)},createCanvasTexture:function(e,t,n){return t===void 0&&(t=!1),n===void 0&&(n=!0),this.canvasToTexture(e,null,t,n)},updateCanvasTexture:function(e,t,n,r){return n===void 0&&(n=!0),r===void 0&&(r=!1),this.canvasToTexture(e,t,r,n)},videoToTexture:function(e,t,n,r){n===void 0&&(n=!1),r===void 0&&(r=!0);var i=this.gl,a=i.NEAREST,o=i.NEAREST,s=e.videoWidth,c=e.videoHeight,l=i.CLAMP_TO_EDGE,d=u(s,c);return!n&&d&&(l=i.REPEAT),this.config.antialias&&(a=d&&this.mipmapFilter?this.mipmapFilter:i.LINEAR,o=i.LINEAR),t?(t.update(e,s,c,r,l,l,a,o,t.format),t):this.createTexture2D(0,a,o,l,l,i.RGBA,e,s,c,!0,!0,r)},createVideoTexture:function(e,t,n){return t===void 0&&(t=!1),n===void 0&&(n=!0),this.videoToTexture(e,null,t,n)},updateVideoTexture:function(e,t,n,r){return n===void 0&&(n=!0),r===void 0&&(r=!1),this.videoToTexture(e,t,r,n)},createUint8ArrayTexture:function(e,t,n,r,i){var a=this.gl,o=a.NEAREST,s=a.NEAREST,c=a.CLAMP_TO_EDGE;return u(t,n)&&(c=a.REPEAT),r===void 0&&(r=!0),i===void 0&&(i=!0),this.createTexture2D(0,o,s,c,c,a.RGBA,e,t,n,r,!1,i)},setTextureFilter:function(e,t){var n=this.gl,r=t===0?n.LINEAR:n.NEAREST,i=this.glTextureUnits,a=i.units[0];return i.bind(e,0),e.update(e.pixels,e.width,e.height,e.flipY,e.wrapS,e.wrapT,r,r,e.format),a&&i.bind(a,0),this},setTextureWrap:function(e,t,n){var r=this.gl;if(!u(e.width,e.height)&&(t!==r.CLAMP_TO_EDGE||n!==r.CLAMP_TO_EDGE))return this;var i=this.glTextureUnits,a=i.units[0];return i.bind(e,0),e.update(e.pixels,e.width,e.height,e.flipY,t,n,e.minFilter,e.magFilter,e.format),a&&i.bind(a,0),this},getMaxTextureSize:function(){return this.config.maxTextureSize},destroy:function(){this.off(c.RESIZE,this.baseDrawingContext.resize,this.baseDrawingContext),this.canvas.removeEventListener(`webglcontextlost`,this.contextLostHandler,!1),this.canvas.removeEventListener(`webglcontextrestored`,this.contextRestoredHandler,!1);var e=function(e){e.destroy()};n(this.glBufferWrappers,e),n(this.glFramebufferWrappers,e),n(this.glProgramWrappers,e),n(this.glTextureWrappers,e),this.removeAllListeners(),this.extensions={},this.gl=null,this.game=null,this.canvas=null,this.contextLost=!0}})})),ur=e(((e,t)=>{var n=x(),i=r(),a=ue(),o=R(),s=N(),c=j(),l=S(),u=me(),d=O();t.exports=new n({Extends:a,initialize:function(e){a.call(this),this.game=e,this.plugins=[],this.scenePlugins=[],this._pendingGlobal=[],this._pendingScene=[],this._customEntries={},e.isBooted?this.boot():e.events.once(i.BOOT,this.boot,this)},boot:function(){var e,t,n,r,a,o,s,c=this.game.config,u=c.installGlobalPlugins;for(u=u.concat(this._pendingGlobal),e=0;e<u.length;e++)t=u[e],n=l(t,`key`,null),r=l(t,`plugin`,null),a=l(t,`start`,!1),o=l(t,`mapping`,null),s=l(t,`data`,null),n&&(r?this.install(n,r,a,o,s):console.warn("Missing `plugin` for key: "+n));for(u=c.installScenePlugins,u=u.concat(this._pendingScene),e=0;e<u.length;e++)t=u[e],n=l(t,`key`,null),r=l(t,`plugin`,null),o=l(t,`mapping`,null),n&&(r?this.installScenePlugin(n,r,o):console.warn("Missing `plugin` for key: "+n));this._pendingGlobal=[],this._pendingScene=[],this.game.events.once(i.DESTROY,this.destroy,this)},addToScene:function(e,t,n){var r,i,a,o=this.game,s=e.scene,c=e.settings.map,l=e.settings.isBooted;for(r=0;r<t.length;r++)i=t[r],o[i]?(e[i]=o[i],c.hasOwnProperty(i)&&(s[c[i]]=e[i])):i===`game`&&c.hasOwnProperty(i)&&(s[c[i]]=o);for(var d=0;d<n.length;d++)for(a=n[d],r=0;r<a.length;r++)if(i=a[r],u.hasCore(i)){var f=u.getCore(i),p=f.mapping,m=p||i,h=new f.plugin(s,this,m);e[m]=h,f.custom?p&&(s[p]=h):c.hasOwnProperty(p)&&(s[c[p]]=h),l&&h.boot()}for(a=this.plugins,r=0;r<a.length;r++){var g=a[r];g.mapping&&(s[g.mapping]=g.plugin)}},getDefaultScenePlugins:function(){var e=this.game.config.defaultPlugins;return e=e.concat(this.scenePlugins)},installScenePlugin:function(e,t,n,r,i){if(i===void 0&&(i=!1),typeof t!=`function`)console.warn(`Invalid Scene Plugin: `+e);else{if(u.hasCore(e)||u.register(e,t,n,!0),this.scenePlugins.indexOf(e)===-1)this.scenePlugins.push(e);else if(!i&&u.hasCore(e)){console.warn(`Scene Plugin key in use: `+e);return}if(r){var a=new t(r,this,e);r.sys[e]=a,n&&n!==``&&(r[n]=a),a.boot()}}},install:function(e,t,n,r,i){if(n===void 0&&(n=!1),r===void 0&&(r=null),i===void 0&&(i=null),typeof t!=`function`)return console.warn(`Invalid Plugin: `+e),null;if(this.ownsCustomPlugin(e))return console.warn(`Plugin key in use: `+e),null;if(r!==null&&(n=!0),!this.game.isBooted)this._pendingGlobal.push({key:e,plugin:t,start:n,mapping:r,data:i});else if(u.registerCustom(e,t,r,i),this._customEntries[e]=u.getCustom(e),n)return this.start(e);return null},ownsCustomPlugin:function(e){return this._customEntries.hasOwnProperty(e)?u.getCustom(e)===this._customEntries[e]:!1},getIndex:function(e){for(var t=this.plugins,n=0;n<t.length;n++)if(t[n].key===e)return n;return-1},getEntry:function(e){var t=this.getIndex(e);if(t!==-1)return this.plugins[t]},isActive:function(e){var t=this.getEntry(e);return t&&t.active},start:function(e,t){t===void 0&&(t=e);var n=this.getEntry(t);return n&&!n.active?(n.active=!0,n.plugin.start()):n||=this.createEntry(e,t),n?n.plugin:null},createEntry:function(e,t){var n=u.getCustom(e);if(n){var r=new n.plugin(this);n={key:t,plugin:r,active:!0,mapping:n.mapping,data:n.data},this.plugins.push(n),r.init(n.data),r.start()}return n},stop:function(e){var t=this.getEntry(e);return t&&t.active&&(t.active=!1,t.plugin.stop()),this},get:function(e,t){t===void 0&&(t=!0);var n=this.getEntry(e);if(n)return n.plugin;var r=this.getClass(e);return r&&t?(n=this.createEntry(e,e),n?n.plugin:null):r||null},getClass:function(e){return u.getCustomClass(e)},removeGlobalPlugin:function(e){var t=this.getEntry(e);t&&d(this.plugins,t),this.ownsCustomPlugin(e)&&u.removeCustom(e),delete this._customEntries[e]},removeScenePlugin:function(e){d(this.scenePlugins,e),u.remove(e)},registerGameObject:function(e,t,n){return t&&c.register(e,t),n&&s.register(e,n),this},removeGameObject:function(e,t,n){return t===void 0&&(t=!0),n===void 0&&(n=!0),t&&c.remove(e),n&&s.remove(e),this},registerFileType:function(e,t,n){o.register(e,t),n&&n.sys.load&&(n.sys.load[e]=t)},destroy:function(){for(var e=0;e<this.plugins.length;e++)this.plugins[e].plugin.destroy();for(var t in this._customEntries)this.ownsCustomPlugin(t)&&u.removeCustom(t);this._customEntries={},this.game.noReturn&&u.destroyCorePlugins(),this.game=null,this.plugins=[],this.scenePlugins=[]}})})),dr=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`SubmitterQuad`],[`BatchHandler`,`BatchHandlerQuad`],[`Transformer`,`TransformerImage`],[`Texturer`,`TexturerImage`]])})),fr=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`SubmitterTileSprite`],[`BatchHandler`,`BatchHandlerTileSprite`],[`Transformer`,`TransformerTileSprite`],[`Texturer`,`TexturerTileSprite`]])})),pr=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`SubmitterQuad`],[`BatchHandler`,`BatchHandlerQuad`]])})),mr=e(((e,t)=>{var n=M();t.exports=function(e,t,r,i,a){var o=i.alpha*r.alpha;if(o<=0)return!1;var s=n(r,i,a).calc;return t.globalCompositeOperation=e.blendModes[r.blendMode],t.globalAlpha=o,t.save(),s.setToContext(t),t.imageSmoothingEnabled=r.frame?!r.frame.source.scaleMode:e.antialias,!0}})),hr=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`SubmitterQuad`],[`BatchHandler`,`BatchHandlerQuad`]])})),gr=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`BatchHandlerTriFlat`],[`FillPath`,`FillPath`],[`FillRect`,`FillRect`],[`FillTri`,`FillTri`],[`StrokePath`,`StrokePath`]])})),_r=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`BatchHandlerShape`],[`FillPath`,`FillPath`],[`FillRect`,`FillRect`],[`FillTri`,`FillTri`],[`StrokePath`,`StrokePath`]])})),vr=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`SubmitterQuad`],[`BatchHandler`,`BatchHandlerQuad`]])})),yr=e(((e,t)=>{t.exports=new(q())([[`BatchHandler`,`BatchHandlerStrip`]])})),br=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`SubmitterQuad`],[`BatchHandler`,`BatchHandlerQuad`],[`Transformer`,`TransformerStamp`],[`Texturer`,`TexturerImage`]])})),xr=e(((e,t)=>{t.exports=new(q())([[`BatchHandler`,`BatchHandlerQuad`]])})),Sr=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision highp float;
#pragma phaserTemplate(fragmentHeader)
#define PI 3.14159265358979323846
uniform int uRepeatMode;
uniform float uOffset;
uniform int uShapeMode;
uniform vec2 uShape;
uniform vec2 uStart;
varying vec2 outTexCoord;
float linear()
{
    float len = length(uShape);
    return dot(uShape, outTexCoord - uStart) / len / len;
}
float bilinear()
{
    return abs(linear());
}
float radial()
{
    return distance(uStart, outTexCoord) / length(uShape);
}
float conicSymmetric()
{
    return dot(normalize(uShape), normalize(outTexCoord - uStart)) * 0.5 + 0.5;
}
float conicAsymmetric()
{
    vec2 fromStart = outTexCoord - uStart;
    float angleFromStart = atan(fromStart.y, fromStart.x);
    float shapeAngle = atan(uShape.y, uShape.x);
    float angle = (angleFromStart - shapeAngle) / PI / 2.0;
    if (angle < 0.0) angle += 1.0;
    return angle;
}
float repeat(float value)
{
    if (uRepeatMode == 1)
    {
        if (value < 0.0 || value > 1.0)
        {
            discard;
        }
        return value;
    }
    else if (uRepeatMode == 2)
    {
        return mod(value, 1.0);
    }
    else if (uRepeatMode == 3)
    {
        return 1.0 - abs(1.0 - mod(value, 2.0));
    }
    return clamp(value, 0.0, 1.0);
}
void main()
{
    float progress = 0.0;
    if (uShapeMode == 0)
    {
        progress = linear();
    }
    else if (uShapeMode == 1)
    {
        progress = bilinear();
    }
    else if (uShapeMode == 2)
    {
        progress = radial();
    }
    else if (uShapeMode == 3)
    {
        progress = conicSymmetric();
    }
    else if (uShapeMode == 4)
    {
        progress = conicAsymmetric();
    }
    progress -= uOffset;
    progress = repeat(progress);
    vec4 bandCol = getRampAt(progress);
    bandCol.rgb *= bandCol.a;
    gl_FragColor = bandCol;
}`})),Cr=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(vertexDefine)
uniform mat4 uProjectionMatrix;
attribute vec2 inPosition;
attribute vec2 inTexCoord;
varying vec2 outTexCoord;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(vertexHeader)
void main ()
{
    gl_Position = uProjectionMatrix * vec4(inPosition, 1.0, 1.0);
    outTexCoord = inTexCoord;
    #pragma phaserTemplate(vertexProcess)
}`})),wr=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(fragmentDefine)
varying vec2 outTexCoord;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    vec4 fragColor = vec4(outTexCoord.xyx, 1.0);
    #pragma phaserTemplate(fragmentProcess)
    gl_FragColor = fragColor;
}`})),Tr=e(((e,t)=>{var n=x(),r=Ge(),i=We(),a=Q(),o=Cr(),s=wr();t.exports=new n({Extends:a,initialize:function(e,t){a.call(this,`ShaderQuad`,e);var n=e.renderer;this.renderer=n,t=this._completeConfig(t),t.updateShaderConfig&&(this.updateShaderConfig=t.updateShaderConfig),this.indexBuffer=n.genericQuadIndexBuffer,this.vertexBufferLayout=new r(n,t.vertexBufferLayout,null),this.programManager=new i(n,[this.vertexBufferLayout],this.indexBuffer),this.programManager.setBaseShader(t.shaderName,t.vertexSource,t.fragmentSource);for(var o=0;o<t.shaderAdditions.length;o++){var s=t.shaderAdditions[o];this.programManager.addAddition(s)}this.setUniform=this.programManager.setUniform.bind(this.programManager),this.transformerNode=e.getNode(`TransformerImage`),this._texturerProxy={frameWidth:1,frameHeight:1,frame:{realWidth:1,realHeight:1},uvSource:{x:0,y:0}}},_completeConfig:function(e){var t=this.renderer.gl,n=e.vertexSource;if(!n){var r=e.vertexKey;if(r){var i=this.manager.renderer.game.cache.shader.get(r);i&&i.glsl&&(n=i.glsl)}}n||=o;var a=e.fragmentSource;if(!a){var c=e.fragmentKey;c&&(i=this.manager.renderer.game.cache.shader.get(c),i&&i.glsl&&(a=i.glsl))}return a||=s,{name:e.name||`ShaderQuad`,shaderName:e.shaderName||e.name||`ShaderQuad`,vertexSource:n,fragmentSource:a,shaderAdditions:e.shaderAdditions||[],vertexBufferLayout:{usage:`DYNAMIC_DRAW`,count:4,layout:[{name:`inPosition`,size:2,type:t.FLOAT,normalized:!1},{name:`inTexCoord`,size:2,type:t.FLOAT,normalized:!1}]}}},run:function(e,t,n){var r=this.manager,i=this.renderer;r.startStandAloneRender(),this.onRunBegin(e);var a=t.width,o=t.height;this._texturerProxy.frame.realWidth=a,this._texturerProxy.frame.realHeight=o,this._texturerProxy.frameWidth=a,this._texturerProxy.frameHeight=o;var s,c,l,u,d,f,p,m;if(t.renderToTexture)s=0,c=0,l=0,u=o,d=a,f=o,p=a,m=0;else{var h=this.transformerNode;h.run(e,t,this._texturerProxy,n);var g=h.quad;s=g[0],c=g[1],l=g[2],u=g[3],d=g[4],f=g[5],p=g[6],m=g[7]}var _=this.vertexBufferLayout.layout.stride,v=this.vertexBufferLayout.buffer,y=v.viewF32,b=0;y[b++]=l,y[b++]=u,y[b++]=t.textureCoordinateBottomLeft.x,y[b++]=t.textureCoordinateBottomLeft.y,y[b++]=s,y[b++]=c,y[b++]=t.textureCoordinateTopLeft.x,y[b++]=t.textureCoordinateTopLeft.y,y[b++]=d,y[b++]=f,y[b++]=t.textureCoordinateBottomRight.x,y[b++]=t.textureCoordinateBottomRight.y,y[b++]=p,y[b++]=m,y[b++]=t.textureCoordinateTopRight.x,y[b++]=t.textureCoordinateTopRight.y,v.update(_*4);var x=this.programManager;this.updateShaderConfig(e,t,this);var S=x.getCurrentProgramSuite();if(S){var C=S.program,w=S.vao,T=this.setUniform;i.setProjectionMatrixFromDrawingContext(e),T(`uProjectionMatrix`,e.renderer.projectionMatrix.val),t.setupUniforms(T,e),x.applyUniforms(C),i.drawElements(e,this.setupTextures(t),C,w,4,0)}this.onRunEnd(e)},setupTextures:function(e){for(var t=e.textures,n=[],r=0;r<t.length;r++){var i=t[r].get().source.glTexture;n.push(i)}return n},updateShaderConfig:function(e,t,n){}})})),Er=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`SubmitterMeshToQuad`],[`BatchHandler`,`BatchHandlerQuad`],[`BatchHandlerTriangles`,`BatchHandlerTri`],[`Transformer`,`TransformerVertex`]])})),Dr=e(((e,t)=>{t.exports=`#version 100
#pragma phaserTemplate(shaderName)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uOffset;
uniform vec4 uColorStart;
uniform vec4 uColorEnd;
uniform float uPower;
uniform int uMode;
varying vec2 outTexCoord;
float trig(vec2 p)
{
    return fract(43757.5453*sin(dot(p, vec2(12.9898,78.233))));
}
void main ()
{
    float value = pow(trig(outTexCoord + uOffset), uPower);
    if (uMode == 0)
    {
        vec4 color = mix(uColorStart, uColorEnd, value);
        color.rgb *= color.a;
        gl_FragColor = color;
    }
    else if (uMode == 1)
    {
        float valueR = pow(trig(outTexCoord + uOffset + 32.1), uPower);
        float valueG = pow(trig(outTexCoord + uOffset + 11.1), uPower);
        float valueB = pow(trig(outTexCoord + uOffset + 23.4), uPower);
        vec4 color = vec4(valueR, valueG, valueB, 1.);
        color *= mix(uColorStart, uColorEnd, value);
        color.rgb *= color.a;
        gl_FragColor = color;
    }
    else if (uMode == 2)
    {
        float valueAngle = pow(trig(outTexCoord + uOffset), uPower) * 3.141592;
        float x = value * cos(valueAngle);
        float y = value * sin(valueAngle);
        vec4 color = vec4(
            x,
            y,
            sqrt(1. - x * x - y * y),
            1.0
        );
        gl_FragColor = color * 0.5 + 0.5;
    }
}`})),Or=e(((e,t)=>{t.exports=`#version 100
#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(fragmentMode)
#pragma phaserTemplate(fragmentIterations)
#pragma phaserTemplate(fragmentNormalMap)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uSeedX;
uniform vec2 uSeedY;
uniform vec2 uCells;
uniform vec2 uCellOffset;
uniform vec2 uVariation;
uniform vec2 uWrap;
uniform float uSmoothing;
uniform float uNormalScale;
uniform vec4 uColorStart;
uniform vec4 uColorEnd;
varying vec2 outTexCoord;
float trig(vec2 p)
{
    return fract(43757.5453*sin(dot(p, vec2(12.9898,78.233))));
}
vec2 bigCoord (vec2 coord, float scale)
{
    return (coord + uCellOffset) * scale * uCells;
}
vec2 hash2D (vec2 coord)
{
    return vec2(
        trig(coord + uSeedX),
        trig(coord + uSeedY)
    ) * uVariation;
}
float worley2D (vec2 uv, float scale)
{
    vec2 coord = bigCoord(uv, scale);
    vec2 point = floor(coord);
    vec2 frac = fract(coord);
    float dist = 12.0;
    for (float j = -1.0; j <= 1.0; j++)
    for (float i = -1.0; i <= 1.0; i++)
    {
        vec2 cellNeighbor = vec2(i, j);
        vec2 jitter = hash2D(mod(point + cellNeighbor, uWrap * scale));
        vec2 diff = cellNeighbor - frac + jitter;
        float d = dot(diff, diff); // Squared length of diff.
        if (d < dist)
        {
            dist = d;
        }
    }
    return sqrt(dist);
}
float worley2DIndex (vec2 uv, float scale)
{
    vec2 coord = bigCoord(uv, scale);
    vec2 point = floor(coord);
    vec2 frac = fract(coord);
    float dist = 12.0;
    float random = 0.0;
    for (float j = -1.0; j <= 1.0; j++)
    for (float i = -1.0; i <= 1.0; i++)
    {
        vec2 cellNeighbor = vec2(i, j);
        vec2 jitter = hash2D(mod(point + cellNeighbor, uWrap * scale));
        vec2 diff = cellNeighbor - frac + jitter;
        float d = dot(diff, diff); // Squared length of diff.
        if (d < dist)
        {
            dist = d;
            random = jitter.x;
        }
    }
    return random;
}
float worley2DSmooth (vec2 uv, float scale)
{
    vec2 coord = bigCoord(uv, scale);
    vec2 point = floor(coord);
    vec2 frac = fract(coord);
    float value = 0.0;
    for (float j = -1.0; j <= 1.0; j++)
    for (float i = -1.0; i <= 1.0; i++)
    {
        vec2 cellNeighbor = vec2(i, j);
        vec2 jitter = hash2D(mod(point + cellNeighbor, uWrap * scale));
        vec2 diff = cellNeighbor - frac + jitter;
        float d = length(diff);
        value += exp2(-32.0 / uSmoothing * d); // Accumulate fast-decaying exponential of length.
    }
    return -(1.0 / 32.0 * uSmoothing) * log2(value);
}
float iterateWorley2D (vec2 uv)
{
    float value = 0.0;
    float itValue = 0.0;
    for (float iteration = 0.0; iteration < ITERATION_COUNT; iteration++)
    {
        float scale = exp2(iteration);
        #ifdef MODE_DISTANCE
            itValue = worley2D(uv + iteration, scale);
        #endif
        #ifdef MODE_INDEX
            itValue = worley2DIndex(uv + iteration, scale);
        #endif
        #ifdef MODE_DISTANCE_SMOOTH
            itValue = worley2DSmooth(uv + iteration, scale);
        #endif
        value += (itValue - 0.5) / scale;
    }
    return value + 0.5;
}
void main ()
{
    float value = iterateWorley2D(outTexCoord);
    #ifndef NORMAL_MAP
        vec4 color = mix(uColorStart, uColorEnd, value);
        color.rgb *= color.a;
        gl_FragColor = color;
    #else
        float dx = dFdx(value) * uNormalScale;
        float dy = dFdy(value) * uNormalScale;
        vec3 normal = vec3(dx, dy, 1.0 - sqrt(dx * dx + dy * dy)) * 0.5 + 0.5;
        gl_FragColor = vec4(normal, 1.0);
    #endif
}`})),kr=e(((e,t)=>{t.exports=`#version 100
#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(fragmentMode)
#pragma phaserTemplate(fragmentIterations)
#pragma phaserTemplate(fragmentNormalMap)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec3 uSeedX;
uniform vec3 uSeedY;
uniform vec3 uSeedZ;
uniform vec3 uCells;
uniform vec3 uCellOffset;
uniform vec3 uVariation;
uniform vec3 uWrap;
uniform float uSmoothing;
uniform float uNormalScale;
uniform vec4 uColorStart;
uniform vec4 uColorEnd;
varying vec2 outTexCoord;
float trig(vec3 p)
{
    return fract(43757.5453*sin(dot(p, vec3(12.9898,78.233, 9441.8953))));
}
vec3 bigCoord (vec3 coord, float scale)
{
    return (coord + uCellOffset) * scale * uCells;
}
vec3 hash3D (vec3 coord)
{
    return vec3(
        trig(coord + uSeedX),
        trig(coord + uSeedY),
        trig(coord + uSeedZ)
    ) * uVariation;
}
float worley3D (vec3 uv, float scale)
{
    vec3 coord = bigCoord(uv, scale);
    vec3 point = floor(coord);
    vec3 frac = fract(coord);
    float dist = 12.0;
    for (float k = -1.0; k <= 1.0; k++)
    for (float j = -1.0; j <= 1.0; j++)
    for (float i = -1.0; i <= 1.0; i++)
    {
        vec3 cellNeighbor = vec3(i, j, k);
        vec3 jitter = hash3D(mod(point + cellNeighbor, uWrap * scale));
        vec3 diff = cellNeighbor - frac + jitter;
        float d = dot(diff, diff); // Squared length of diff.
        if (d < dist)
        {
            dist = d;
        }
    }
    return sqrt(dist);
}
float worley3DIndex (vec3 uv, float scale)
{
    vec3 coord = bigCoord(uv, scale);
    vec3 point = floor(coord);
    vec3 frac = fract(coord);
    float dist = 12.0;
    float random = 0.0;
    for (float k = -1.0; k <= 1.0; k++)
    for (float j = -1.0; j <= 1.0; j++)
    for (float i = -1.0; i <= 1.0; i++)
    {
        vec3 cellNeighbor = vec3(i, j, k);
        vec3 jitter = hash3D(mod(point + cellNeighbor, uWrap * scale));
        vec3 diff = cellNeighbor - frac + jitter;
        float d = dot(diff, diff); // Squared length of diff.
        if (d < dist)
        {
            dist = d;
            random = jitter.x;
        }
    }
    return random;
}
float worley3DSmooth (vec3 uv, float scale)
{
    vec3 coord = bigCoord(uv, scale);
    vec3 point = floor(coord);
    vec3 frac = fract(coord);
    float value = 0.0;
    for (float k = -1.0; k <= 1.0; k++)
    for (float j = -1.0; j <= 1.0; j++)
    for (float i = -1.0; i <= 1.0; i++)
    {
        vec3 cellNeighbor = vec3(i, j, k);
        vec3 jitter = hash3D(mod(point + cellNeighbor, uWrap * scale));
        vec3 diff = cellNeighbor - frac + jitter;
        float d = length(diff);
        value += exp2(-32.0 / uSmoothing * d); // Accumulate fast-decaying exponential of length.
    }
    return -(1.0 / 32.0 * uSmoothing) * log2(value);
}
float iterateWorley3D (vec3 uv)
{
    float value = 0.0;
    float itValue = 0.0;
    for (float iteration = 0.0; iteration < ITERATION_COUNT; iteration++)
    {
        float scale = exp2(iteration);
        #ifdef MODE_DISTANCE
            itValue = worley3D(uv + iteration, scale);
        #endif
        #ifdef MODE_INDEX
            itValue = worley3DIndex(uv + iteration, scale);
        #endif
        #ifdef MODE_DISTANCE_SMOOTH
            itValue = worley3DSmooth(uv + iteration, scale);
        #endif
        value += (itValue - 0.5) / scale;
    }
    return value + 0.5;
}
void main ()
{
    vec3 uv = vec3(outTexCoord, 0.0);
    float value = iterateWorley3D(uv);
    #ifndef NORMAL_MAP
        vec4 color = mix(uColorStart, uColorEnd, value);
        color.rgb *= color.a;
        gl_FragColor = color;
    #else
        float dx = dFdx(value) * uNormalScale;
        float dy = dFdy(value) * uNormalScale;
        vec3 normal = vec3(dx, dy, 1.0 - sqrt(dx * dx + dy * dy)) * 0.5 + 0.5;
        gl_FragColor = vec4(normal, 1.0);
    #endif
}`})),Ar=e(((e,t)=>{t.exports=`#version 100
#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(fragmentMode)
#pragma phaserTemplate(fragmentIterations)
#pragma phaserTemplate(fragmentNormalMap)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec4 uSeedX;
uniform vec4 uSeedY;
uniform vec4 uSeedZ;
uniform vec4 uSeedW;
uniform vec4 uCells;
uniform vec4 uCellOffset;
uniform vec4 uVariation;
uniform vec4 uWrap;
uniform float uSmoothing;
uniform float uNormalScale;
uniform vec4 uColorStart;
uniform vec4 uColorEnd;
varying vec2 outTexCoord;
float trig(vec4 p)
{
    return fract(43757.5453*sin(dot(p, vec4(12.9898,78.233,9441.8953,61.99))));
}
vec4 bigCoord (vec4 coord, float scale)
{
    return (coord + uCellOffset) * scale * uCells;
}
vec4 hash4D (vec4 coord)
{
    return vec4(
        trig(coord + uSeedX),
        trig(coord + uSeedY),
        trig(coord + uSeedZ),
        trig(coord + uSeedW)
    ) * uVariation;
}
float worley4D (vec4 uv, float scale)
{
    vec4 coord = bigCoord(uv, scale);
    vec4 point = floor(coord);
    vec4 frac = fract(coord);
    float dist = 16.0;
    for (float l = -1.0; l <= 1.0; l++)
    for (float k = -1.0; k <= 1.0; k++)
    for (float j = -1.0; j <= 1.0; j++)
    for (float i = -1.0; i <= 1.0; i++)
    {
        vec4 cellNeighbor = vec4(i, j, k, l);
        vec4 jitter = hash4D(mod(point + cellNeighbor, uWrap * scale));
        vec4 diff = cellNeighbor - frac + jitter;
        float d = dot(diff, diff); // Squared length of diff.
        if (d < dist)
        {
            dist = d;
        }
    }
    return sqrt(dist);
}
float worley4DIndex (vec4 uv, float scale)
{
    vec4 coord = bigCoord(uv, scale);
    vec4 point = floor(coord);
    vec4 frac = fract(coord);
    float dist = 16.0;
    float random = 0.0;
    for (float l = -1.0; l <= 1.0; l++)
    for (float k = -1.0; k <= 1.0; k++)
    for (float j = -1.0; j <= 1.0; j++)
    for (float i = -1.0; i <= 1.0; i++)
    {
        vec4 cellNeighbor = vec4(i, j, k, l);
        vec4 jitter = hash4D(mod(point + cellNeighbor, uWrap * scale));
        vec4 diff = cellNeighbor - frac + jitter;
        float d = dot(diff, diff); // Squared length of diff.
        if (d < dist)
        {
            dist = d;
            random = jitter.x;
        }
    }
    return random;
}
float worley4DSmooth (vec4 uv, float scale)
{
    vec4 coord = bigCoord(uv, scale);
    vec4 point = floor(coord);
    vec4 frac = fract(coord);
    float value = 0.0;
    for (float l = -1.0; l <= 1.0; l++)
    for (float k = -1.0; k <= 1.0; k++)
    for (float j = -1.0; j <= 1.0; j++)
    for (float i = -1.0; i <= 1.0; i++)
    {
        vec4 cellNeighbor = vec4(i, j, k, l);
        vec4 jitter = hash4D(mod(point + cellNeighbor, uWrap * scale));
        vec4 diff = cellNeighbor - frac + jitter;
        float d = length(diff);
        value += exp2(-32.0 / uSmoothing * d); // Accumulate fast-decaying exponential of length.
    }
    return -(1.0 / 32.0 * uSmoothing) * log2(value);
}
float iterateWorley4D (vec4 uv)
{
    float value = 0.0;
    float itValue = 0.0;
    for (float iteration = 0.0; iteration < ITERATION_COUNT; iteration++)
    {
        float scale = exp2(iteration);
        #ifdef MODE_DISTANCE
            itValue = worley4D(uv + iteration, scale);
        #endif
        #ifdef MODE_INDEX
            itValue = worley4DIndex(uv + iteration, scale);
        #endif
        #ifdef MODE_DISTANCE_SMOOTH
            itValue = worley4DSmooth(uv + iteration, scale);
        #endif
        value += (itValue - 0.5) / scale;
    }
    return value + 0.5;
}
void main ()
{
    vec4 uv = vec4(outTexCoord, 0.0, 0.0);
    float value = iterateWorley4D(uv);
    #ifndef NORMAL_MAP
        vec4 color = mix(uColorStart, uColorEnd, value);
        color.rgb *= color.a;
        gl_FragColor = color;
    #else
        float dx = dFdx(value) * uNormalScale;
        float dy = dFdy(value) * uNormalScale;
        vec3 normal = vec3(dx, dy, 1.0 - sqrt(dx * dx + dy * dy)) * 0.5 + 0.5;
        gl_FragColor = vec4(normal, 1.0);
    #endif
}`})),jr=e(((e,t)=>{t.exports=`#version 100
#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(fragmentIterations)
#pragma phaserTemplate(fragmentNormalMap)
#ifndef ITERATION_COUNT
#define ITERATION_COUNT 1.0
#endif
#ifndef WARP_ITERATION_COUNT
#define WARP_ITERATION_COUNT 1.0
#endif
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uCells;
uniform vec2 uPeriod;
uniform vec2 uOffset;
uniform float uFlow;
uniform float uDetailPower;
uniform float uFlowPower;
uniform float uContributionPower;
uniform float uWarpDetailPower;
uniform float uWarpFlowPower;
uniform float uWarpContributionPower;
uniform float uWarpAmount;
uniform vec4 uColorStart;
uniform vec4 uColorEnd;
uniform float uNormalScale;
uniform float uValueFactor;
uniform float uValueAdd;
uniform float uValuePower;
uniform vec2 uSeed;
varying vec2 outTexCoord;
float psrdnoise(vec2 x, vec2 period, float alpha)
{
    vec2 uv = vec2(x.x+x.y*0.5, x.y);
    vec2 i0 = floor(uv), f0 = fract(uv);
    float cmp = step(f0.y, f0.x);
    vec2 o1 = vec2(cmp, 1.0-cmp);
    vec2 i1 = i0 + o1, i2 = i0 + 1.0;
    vec2 v0 = vec2(i0.x - i0.y*0.5, i0.y);
    vec2 v1 = vec2(v0.x + o1.x - o1.y*0.5, v0.y + o1.y);
    vec2 v2 = vec2(v0.x + 0.5, v0.y + 1.0);
    vec2 x0 = x - v0, x1 = x - v1, x2 = x - v2;
    vec3 iu, iv, xw, yw;
    if(any(greaterThan(period, vec2(0.0)))) {
        xw = vec3(v0.x, v1.x, v2.x); yw = vec3(v0.y, v1.y, v2.y);
        if(period.x > 0.0)
            xw = mod(vec3(v0.x, v1.x, v2.x), period.x);
        if(period.y > 0.0)
            yw = mod(vec3(v0.y, v1.y, v2.y), period.y);
        iu = floor(xw + 0.5*yw + 0.5); iv = floor(yw + 0.5);
    } else {
        iu = vec3(i0.x, i1.x, i2.x); iv = vec3(i0.y, i1.y, i2.y);
    }
    iu += uSeed.xxx; iv += uSeed.yyy;
    vec3 hash = mod(iu, 289.0);
    hash = mod((hash*51.0 + 2.0)*hash + iv, 289.0);
    hash = mod((hash*34.0 + 10.0)*hash, 289.0);
    vec3 psi = hash*0.07482 + alpha;
    vec3 gx = cos(psi); vec3 gy = sin(psi);
    vec2 g0 = vec2(gx.x, gy.x);
    vec2 g1 = vec2(gx.y, gy.y);
    vec2 g2 = vec2(gx.z, gy.z);
    vec3 w = 0.8 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2));
    w = max(w, 0.0); vec3 w2 = w*w; vec3 w4 = w2*w2;
    vec3 gdotx = vec3(dot(g0, x0), dot(g1, x1), dot(g2, x2));
    float n = dot(w4, gdotx);
    return 10.9*n;
}
float iterate (vec2 coord, float detailPower, float flowPower, float contributionPower)
{
    float value = 0.;
    float itValue = 0.;
    for (float iteration = 0.; iteration < ITERATION_COUNT; iteration++)
    {
        float detailScale = pow(detailPower, iteration);
        float flowScale = pow(flowPower, iteration);
        itValue = psrdnoise((coord + iteration) * detailScale, uPeriod * detailScale, uFlow * flowScale + iteration);
        value += itValue / pow(contributionPower, iteration);
    }
    return value;
}
float iterateWarp (vec2 coord, float detailPower, float flowPower, float contributionPower)
{
    float value = 0.;
    float itValue = 0.;
    for (float iteration = 0.; iteration < WARP_ITERATION_COUNT; iteration++)
    {
        float detailScale = pow(detailPower, iteration);
        float flowScale = pow(flowPower, iteration);
        itValue = psrdnoise((coord + iteration) * detailScale, uPeriod * detailScale, uFlow * flowScale + iteration);
        value += itValue / pow(contributionPower, iteration);
    }
    return value;
}
vec2 warp (vec2 coord)
{
    vec2 o2 = vec2(11.3, 23.7);
    float coord1 = iterateWarp(coord, uWarpDetailPower, uWarpFlowPower, uWarpContributionPower);
    float coord2 = iterateWarp(coord + o2, uWarpDetailPower, uWarpFlowPower, uWarpContributionPower);
    return vec2(coord1, coord2);
}
void main ()
{
    vec2 coord = outTexCoord * uCells + uOffset;
    if (uWarpAmount > 0.)
    {
        coord += warp(coord) * uWarpAmount;
    }
    float value = iterate(coord, uDetailPower, uFlowPower, uContributionPower) * uValueFactor + uValueAdd;
    value = pow(clamp(value, 0., 1.), uValuePower);
    #ifndef NORMAL_MAP
    vec4 color = mix(uColorStart, uColorEnd, value);
    color.rgb *= color.a;
    gl_FragColor = color;
    #else
    float dx = dFdx(value) * uNormalScale;
    float dy = dFdy(value) * uNormalScale;
    vec3 normal = vec3(dx, dy, 1.0 - sqrt(dx * dx + dy * dy)) * 0.5 + 0.5;
    gl_FragColor = vec4(normal, 1.0);
    #endif
}`})),Mr=e(((e,t)=>{t.exports=`#version 100
#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(fragmentIterations)
#pragma phaserTemplate(fragmentNormalMap)
#ifndef ITERATION_COUNT
#define ITERATION_COUNT 1.0
#endif
#ifndef WARP_ITERATION_COUNT
#define WARP_ITERATION_COUNT 1.0
#endif
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec3 uCells;
uniform vec3 uPeriod;
uniform vec3 uOffset;
uniform float uFlow;
uniform float uDetailPower;
uniform float uFlowPower;
uniform float uContributionPower;
uniform float uWarpDetailPower;
uniform float uWarpFlowPower;
uniform float uWarpContributionPower;
uniform float uWarpAmount;
uniform vec4 uColorStart;
uniform vec4 uColorEnd;
uniform float uNormalScale;
uniform float uValueFactor;
uniform float uValueAdd;
uniform float uValuePower;
uniform vec3 uSeed;
varying vec2 outTexCoord;
vec4 permute(vec4 i) {
    vec4 im = mod(i, 289.0);
    return mod(((im * 34.0) + 10.0) * im, 289.0);
}
float psrdnoise(vec3 x, vec3 period, float alpha) {
    const mat3 M = mat3(0.0, 1.0, 1.0, 1.0, 0.0, 1.0, 1.0, 1.0, 0.0);
    const mat3 Mi = mat3(-0.5, 0.5, 0.5, 0.5, -0.5, 0.5, 0.5, 0.5, -0.5);
    vec3 uvw = M * x;
    vec3 i0 = floor(uvw);
    vec3 f0 = fract(uvw);
    vec3 g_ = step(f0.xyx, f0.yzz);
    vec3 l_ = 1.0 - g_;
    vec3 g = vec3(l_.z, g_.xy);
    vec3 l = vec3(l_.xy, g_.z);
    vec3 o1 = min(g, l);
    vec3 o2 = max(g, l);
    vec3 i1 = i0 + o1, i2 = i0 + o2, i3 = i0 + 1.0;
    vec3 v0 = Mi * i0, v1 = Mi * i1, v2 = Mi * i2, v3 = Mi * i3;
    vec3 x0 = x - v0, x1 = x - v1, x2 = x - v2, x3 = x - v3;
    if(any(greaterThan(period, vec3(0.0)))) {
        vec4 vx = vec4(v0.x, v1.x, v2.x, v3.x);
        vec4 vy = vec4(v0.y, v1.y, v2.y, v3.y);
        vec4 vz = vec4(v0.z, v1.z, v2.z, v3.z);
        if(period.x > 0.0)
            vx = mod(vx, period.x);
        if(period.y > 0.0)
            vy = mod(vy, period.y);
        if(period.z > 0.0)
            vz = mod(vz, period.z);
        i0 = floor(M * vec3(vx.x, vy.x, vz.x) + 0.5);
        i1 = floor(M * vec3(vx.y, vy.y, vz.y) + 0.5);
        i2 = floor(M * vec3(vx.z, vy.z, vz.z) + 0.5);
        i3 = floor(M * vec3(vx.w, vy.w, vz.w) + 0.5);
    }
    i0 += uSeed; i1 += uSeed; i2 += uSeed; i3 += uSeed;
    vec4 hash = permute(permute(permute(vec4(i0.z, i1.z, i2.z, i3.z)) + vec4(i0.y, i1.y, i2.y, i3.y)) + vec4(i0.x, i1.x, i2.x, i3.x));
    vec4 theta = hash * 3.883222077;
    vec4 sz = 0.996539792 - 0.006920415 * hash;
    vec4 psi = hash * 0.108705628;
    vec4 Ct = cos(theta);
    vec4 St = sin(theta);
    vec4 sz_prime = sqrt(1.0 - sz * sz);
    vec4 gx, gy, gz;
    if(alpha != 0.0) {
        vec4 px = Ct * sz_prime;
        vec4 py = St * sz_prime;
        vec4 pz = sz;
        vec4 Sp = sin(psi);
        vec4 Cp = cos(psi);
        vec4 Ctp = St * Sp - Ct * Cp;
        vec4 qx = mix(Ctp * St, Sp, sz);
        vec4 qy = mix(-Ctp * Ct, Cp, sz);
        vec4 qz = -(py * Cp + px * Sp);
        vec4 Sa = vec4(sin(alpha));
        vec4 Ca = vec4(cos(alpha));
        gx = Ca * px + Sa * qx;
        gy = Ca * py + Sa * qy;
        gz = Ca * pz + Sa * qz;
    } else {
        gx = Ct * sz_prime;
        gy = St * sz_prime;
        gz = sz;
    }
    vec3 g0 = vec3(gx.x, gy.x, gz.x), g1 = vec3(gx.y, gy.y, gz.y);
    vec3 g2 = vec3(gx.z, gy.z, gz.z), g3 = vec3(gx.w, gy.w, gz.w);
    vec4 w = 0.5 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3));
    w = max(w, 0.0);
    vec4 w2 = w * w;
    vec4 w3 = w2 * w;
    vec4 gdotx = vec4(dot(g0, x0), dot(g1, x1), dot(g2, x2), dot(g3, x3));
    float n = dot(w3, gdotx);
    return 39.5 * n;
}
float iterate (vec3 coord, float detailPower, float flowPower, float contributionPower)
{
    float value = 0.;
    float itValue = 0.;
    for (float iteration = 0.; iteration < ITERATION_COUNT; iteration++)
    {
        float detailScale = pow(detailPower, iteration);
        float flowScale = pow(flowPower, iteration);
        itValue = psrdnoise((coord + iteration) * detailScale, uPeriod * detailScale, uFlow * flowScale + iteration);
        value += itValue / pow(contributionPower, iteration);
    }
    return value;
}
float iterateWarp (vec3 coord, float detailPower, float flowPower, float contributionPower)
{
    float value = 0.;
    float itValue = 0.;
    for (float iteration = 0.; iteration < WARP_ITERATION_COUNT; iteration++)
    {
        float detailScale = pow(detailPower, iteration);
        float flowScale = pow(flowPower, iteration);
        itValue = psrdnoise((coord + iteration) * detailScale, uPeriod * detailScale, uFlow * flowScale + iteration);
        value += itValue / pow(contributionPower, iteration);
    }
    return value;
}
vec3 warp (vec3 coord)
{
    vec3 o2 = vec3(11.3, 23.7, 13.1);
    vec3 o3 = vec3(29.9, 2.3, 31.7);
    float coord1 = iterateWarp(coord, uWarpDetailPower, uWarpFlowPower, uWarpContributionPower);
    float coord2 = iterateWarp(coord + o2, uWarpDetailPower, uWarpFlowPower, uWarpContributionPower);
    float coord3 = iterateWarp(coord + o3, uWarpDetailPower, uWarpFlowPower, uWarpContributionPower);
    return vec3(coord1, coord2, coord3);
}
void main ()
{
    vec3 coord = (vec3(outTexCoord, 0.0) * uCells) + uOffset;
    if (uWarpAmount > 0.)
    {
        coord += warp(coord) * uWarpAmount;
    }
    float value = iterate(coord, uDetailPower, uFlowPower, uContributionPower) * uValueFactor + uValueAdd;
    value = pow(clamp(value, 0., 1.), uValuePower);
    #ifndef NORMAL_MAP
    vec4 color = mix(uColorStart, uColorEnd, value);
    color.rgb *= color.a;
    gl_FragColor = color;
    #else
    float dx = dFdx(value) * uNormalScale;
    float dy = dFdy(value) * uNormalScale;
    vec3 normal = vec3(dx, dy, 1.0 - sqrt(dx * dx + dy * dy)) * 0.5 + 0.5;
    gl_FragColor = vec4(normal, 1.0);
    #endif
}`})),Nr=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision mediump float;
uniform sampler2D uMainSampler;
varying vec2 outTexCoord;
varying vec4 outTint;
void main ()
{
    gl_FragColor = texture2D(uMainSampler, outTexCoord) * outTint;
}`})),Pr=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
precision highp float;
uniform mat4 uProjectionMatrix;
uniform vec2 uOrigin;
uniform vec4 uAxes;
uniform vec4 uSize;
uniform vec4 uScroll;
uniform vec4 uField;
uniform vec4 uStar;
uniform vec4 uColorNear;
uniform vec4 uColorFar;
uniform vec4 uFrame;
attribute float inVertex;
attribute float inIndex;
varying vec2 outTexCoord;
varying vec4 outTint;
vec3 hash (float n)
{
    vec3 p = fract(vec3(n) * vec3(0.1031, 0.1030, 0.0973) + uField.y);
    p += dot(p, p.yzx + 33.33);
    return fract((p.xxy + p.yzz) * p.zyx);
}
void main ()
{
    float index = inIndex + uScroll.w;
    vec3 rnd = hash(index);
    float depth = 0.0;
    float fade = 1.0;
    vec2 size;
    vec2 pos;
    if (uField.w > 0.0)
    {
        float phase = fract(rnd.z + uScroll.z);
        float angle = rnd.x * 6.2831853;
        float radius = uField.w * mix(0.05, 0.5, rnd.y) / mix(1.0, 0.05, phase);
        depth = 1.0 - phase;
        fade = min(1.0, phase * 8.0);
        size = floor(mix(uStar.xy, uStar.zw, depth) + 0.5);
        pos = uSize.zw + vec2(cos(angle), sin(angle)) * radius - size * 0.5;
    }
    else
    {
        if (uField.x > 1.0)
        {
            depth = floor(mod(index, uField.x)) / (uField.x - 1.0);
        }
        size = floor(mix(uStar.xy, uStar.zw, depth) + 0.5);
        vec2 area = uSize.xy + size;
        pos = mod(rnd.xy * area - uScroll.xy * mix(1.0, uField.z, depth), area) - size;
    }
    pos = floor(pos);
    vec2 corner = vec2(floor(inVertex * 0.5), 1.0 - mod(inVertex, 2.0));
    vec2 point = clamp(pos + corner * size, vec2(0.0), uSize.xy);
    outTexCoord = mix(uFrame.xy, uFrame.zw, (point - pos) / size);
    vec4 color = mix(uColorNear, uColorFar, depth);
    float alpha = color.a * fade;
    outTint = vec4(color.rgb * alpha, alpha);
    gl_Position = uProjectionMatrix * vec4(uOrigin + uAxes.xy * point.x + uAxes.zw * point.y, 1.0, 1.0);
}`})),Fr=e(((e,t)=>{var n=x(),r=We(),i=Ge(),a=Q(),o=Nr(),s=Pr(),c=2048;t.exports=new n({Extends:a,initialize:function(e){a.call(this,`SubmitterSkyStars`,e);var t=e.renderer,n;this.vertexBufferLayout=new i(t,{usage:`STATIC_DRAW`,count:4,layout:[{name:`inVertex`,size:1,type:`FLOAT`,normalized:!1}]},null),this.instanceBufferLayout=new i(t,{usage:`STATIC_DRAW`,instanceDivisor:1,count:c,layout:[{name:`inIndex`,size:1,type:`FLOAT`,normalized:!1}]},null);var l=this.vertexBufferLayout.buffer;for(n=0;n<4;n++)l.viewF32[n]=n;l.update();var u=this.instanceBufferLayout.buffer;for(n=0;n<c;n++)u.viewF32[n]=n;u.update(),this.programManager=new r(t,[this.vertexBufferLayout,this.instanceBufferLayout]),this.programManager.setBaseShader(`SkyStars`,s,o),this.programManager.setUniform(`uMainSampler`,0),this._uniforms={uOrigin:[0,0],uAxes:[1,0,0,1],uSize:[0,0,0,0],uScroll:[0,0,0,0],uField:[0,0,0,0],uStar:[0,0,0,0],uColorNear:[0,0,0,0],uColorFar:[0,0,0,0],uFrame:[0,0,0,0]},this._textures=[null]},run:function(e,t,n,r){var i=this.programManager,a=i.getCurrentProgramSuite();if(a){this.manager.startStandAloneRender(),this.onRunBegin(e);var o=this.manager.renderer,s=a.program,l=this._uniforms,u=this._textures,d=t.width,f=t.height,p,m=l.uOrigin,h=l.uAxes,g=l.uSize,_=l.uScroll,v=l.uField,y=l.uStar;r?(m[0]=r[0],m[1]=r[1],h[0]=(r[6]-r[0])/d,h[1]=(r[7]-r[1])/d,h[2]=(r[2]-r[0])/f,h[3]=(r[3]-r[1])/f):(m[0]=0,m[1]=0,h[0]=1,h[1]=0,h[2]=0,h[3]=1),g[0]=d,g[1]=f,o.setProjectionMatrixFromDrawingContext(e),i.setUniform(`uProjectionMatrix`,o.projectionMatrix.val);for(var b=0;b<t.stars.length;b++){var x=t.stars[b],S=Math.floor(x.count),C=x.frame;if(!(!x.visible||S<1)){var w=x.originX*d,T=x.originY*f,E=C.cutHeight/C.cutWidth;g[2]=w,g[3]=T,_[0]=x.scrollX+n.scrollX*x.cameraFactorX,_[1]=x.scrollY+n.scrollY*x.cameraFactorY,_[2]=x.scrollZ,v[0]=Math.max(1,Math.floor(x.layers)),v[1]=x.seed*.618034%1,v[2]=x.farSpeed,v[3]=0,x.is3D&&(w=Math.max(w,d-w),T=Math.max(T,f-T),v[3]=Math.sqrt(w*w+T*T)),y[0]=x.size,y[1]=x.size*E,y[2]=x.farSize,y[3]=x.farSize*E,this.setColor(l.uColorNear,x.color,x.alpha*t.alpha),this.setColor(l.uColorFar,x.farColor,x.farAlpha*t.alpha),l.uFrame[0]=C.u0,l.uFrame[1]=C.v0,l.uFrame[2]=C.u1,l.uFrame[3]=C.v1,u[0]=C.glTexture;for(var D=0;D<S;D+=c){for(p in _[3]=D,l)i.setUniform(p,l[p]);i.applyUniforms(s),o.drawInstancedArrays(e,u,s,a.vao,0,4,Math.min(c,S-D))}}}u[0]=null,this.onRunEnd(e)}},setColor:function(e,t,n){e[0]=(t>>16&255)/255,e[1]=(t>>8&255)/255,e[2]=(t&255)/255,e[3]=n}})})),Ir=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform sampler2D uRampSampler;
uniform vec4 uSky;
uniform vec4 uScroll;
uniform float uRepeat;
varying vec2 outTexCoord;
void main ()
{
    float y = (1.0 - outTexCoord.y) * uSky.x + uScroll.x;
    float band = floor(y / uSky.y) * uSky.y;
    float t = mix((band + uScroll.y) * uScroll.z, (y + uScroll.y) * uScroll.w, uSky.z);
    t = mix(clamp(t, 0.0, 1.0), fract(t), uRepeat);
    gl_FragColor = texture2D(uRampSampler, vec2((t * 255.0 + 0.5) / 256.0, 0.5)) * uSky.w;
}`})),Lr=e(((e,t)=>{t.exports=new(q())([[`BatchHandler`,`BatchHandlerPointLight`]])})),Rr=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#pragma phaserTemplate(fragmentDefine)
uniform vec2 uResolution;
varying vec2 outTexCoord;
varying vec4 outTintEffect;
varying vec4 outTint;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(fragmentHeader)
void main ()
{
    #pragma phaserTemplate(fragmentProcess)
    gl_FragColor = fragColor;
}`})),zr=e(((e,t)=>{t.exports=`#pragma phaserTemplate(shaderName)
#pragma phaserTemplate(extensions)
#pragma phaserTemplate(features)
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#define ROUND_BIAS 0.5001
#pragma phaserTemplate(vertexDefine)
uniform mat4 uProjectionMatrix;
uniform mat3 uViewMatrix;
uniform vec3 uCameraScrollAndAlpha;
uniform int uRoundPixels;
uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uDiffuseResolution;
uniform vec2 uFrameDataResolution;
uniform sampler2D uFrameDataTexture;
uniform float uGravity;
attribute float inVertex;
attribute vec4 inPositionX;
attribute vec4 inPositionY;
attribute vec4 inRotation;
attribute vec4 inScaleX;
attribute vec4 inScaleY;
attribute vec4 inAlpha;
attribute vec4 inFrame;
attribute vec4 inTintBlend;
attribute vec4 inTintTL;
attribute vec4 inTintTR;
attribute vec4 inTintBL;
attribute vec4 inTintBR;
attribute vec4 inOriginAndTintModeAndCreationTime;
attribute vec2 inScrollFactor;
varying vec2 outTexCoord;
varying vec4 outTintEffect;
varying vec4 outTint;
#pragma phaserTemplate(outVariables)
#pragma phaserTemplate(vertexHeader)
const float PI = 3.14159265359;
const float HALF_PI = PI / 2.0;
const float BOUNCE_OVERSHOOT = 1.70158;
const float BOUNCE_OVERSHOOT_PLUS = BOUNCE_OVERSHOOT + 1.0;
const float BOUNCE_OVERSHOOT_IN_OUT = BOUNCE_OVERSHOOT * 1.525;
const float BOUNCE_OVERSHOOT_IN_OUT_PLUS = BOUNCE_OVERSHOOT_IN_OUT + 1.0;
float animate (vec4 anim)
{
    float value = anim.x;
    float a = anim.y;
    float b = abs(anim.z);
    float c = abs(anim.w);
    bool yoyo = anim.z < 0.0;
    bool loop = anim.w > 0.0;
    int type = int(floor(c));
    if (type == 0|| b == 0.0)
    {
        return value;
    }
    float duration = b;
    float delay = mod(c, 1.0) * 2.0;
    float rawTime = ((uTime - inOriginAndTintModeAndCreationTime.w) / duration) - delay;
    float time = mod(rawTime, 1.0);
    if (loop && yoyo && (mod(rawTime, 2.0) >= 1.0))
    {
        time = 1.0 - time;
    }
    float repeats = loop ? 0.0 : floor(rawTime);
    float timeContinuous = loop ? time : rawTime;
    #ifdef FEATURE_LINEAR
    if (type == 1)
    {
        return value + a * timeContinuous;
    }
    #endif
    #ifdef FEATURE_GRAVITY
    if (type == 2)
    {
        float v = floor(a);
        float gravityFactor = (a - v) * 2.0 - 1.0;
        if (gravityFactor == 0.0)
        {
            gravityFactor = 1.0;
        }
        float seconds = timeContinuous * duration / 1000.0;
        float accel = uGravity * gravityFactor;
        return value + (v * seconds) + (0.5 * accel * seconds * seconds);
    }
    #endif
    #ifdef FEATURE_QUAD_EASEOUT
    if (type == 10)
    {
        return value + a * time * (2.0 - time)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_QUAD_EASEIN
    if (type == 11)
    {
        return value + a * time * time
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_QUAD_EASEINOUT
    if (type == 12)
    {
        time *= 2.0;
        if (time < 1.0)
        {
            return value + a * time * time * 0.5
                + repeats * a;
        }
        time -= 1.0;
        return value + a * -0.5 * (time * (time - 2.0) - 1.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_CUBIC_EASEOUT
    if (type == 20)
    {
        time -= 1.0;
        return value + a * (time * time * time + 1.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_CUBIC_EASEIN
    if (type == 21)
    {
        return value + a * time * time * time
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_CUBIC_EASEINOUT
    if (type == 22)
    {
        time *= 2.0;
        if (time < 1.0)
        {
            return value + a * time * time * time * 0.5
                + repeats * a;
        }
        time -= 2.0;
        return value + a * 0.5 * (time * time * time + 2.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_QUART_EASEOUT
    if (type == 30)
    {
        time -= 1.0;
        return value + a * (1.0 - time * time * time * time)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_QUART_EASEIN
    if (type == 31)
    {
        return value + a * time * time * time * time
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_QUART_EASEINOUT
    if (type == 32)
    {
        time *= 2.0;
        if (time < 1.0)
        {
            return value + a * time * time * time * time * 0.5
                + repeats * a;
        }
        time -= 2.0;
        return value + a * -0.5 * (time * time * time * time - 2.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_QUINT_EASEOUT
    if (type == 40)
    {
        time -= 1.0;
        return value + a * (time * time * time * time * time + 1.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_QUINT_EASEIN
    if (type == 41)
    {
        return value + a * time * time * time * time * time
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_QUINT_EASEINOUT
    if (type == 42)
    {
        time *= 2.0;
        if (time < 1.0)
        {
            return value + a * time * time * time * time * time * 0.5
                + repeats * a;
        }
        time -= 2.0;
        return value + a * 0.5 * (time * time * time * time * time + 2.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_SINE_EASEOUT
    if (type == 50)
    {
        return value + a * sin(time * HALF_PI)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_SINE_EASEIN
    if (type == 51)
    {
        return value + a * (1.0 - cos(time * HALF_PI))
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_SINE_EASEINOUT
    if (type == 52)
    {
        return value + a * 0.5 * (1.0 - cos(PI * time))
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_EXPO_EASEOUT
    if (type == 60)
    {
        return value + a * (1.0 - pow(2.0, -10.0 * time))
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_EXPO_EASEIN
    if (type == 61)
    {
        return value + a * pow(2.0, 10.0 * (time - 1.0) - 0.001)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_EXPO_EASEINOUT
    if (type == 62)
    {
        time *= 2.0;
        if (time < 1.0)
        {
            return value + a * 0.5 * pow(2.0, 10.0 * (time - 1.0))
                + repeats * a;
        }
        return value + a * 0.5 * (2.0 - pow(2.0, -10.0 * (time - 1.0)))
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_CIRC_EASEOUT
    if (type == 70)
    {
        time -= 1.0;
        return value + a * sqrt(1.0 - time * time)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_CIRC_EASEIN
    if (type == 71)
    {
        return value + a * (1.0 - sqrt(1.0 - time * time))
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_CIRC_EASEINOUT
    if (type == 72)
    {
        time *= 2.0;
        if (time < 1.0)
        {
            return value + a * -0.5 * (sqrt(1.0 - time * time) - 1.0)
                + repeats * a;
        }
        time -= 2.0;
        return value + a * 0.5 * (sqrt(1.0 - time * time) + 1.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_BACK_EASEOUT
    if (type == 90)
    {
        time -= 1.0;
        return value + a * (time * time * (BOUNCE_OVERSHOOT_PLUS * time + BOUNCE_OVERSHOOT) + 1.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_BACK_EASEIN
    if (type == 91)
    {
        return value + a * time * time * (BOUNCE_OVERSHOOT_PLUS * time - BOUNCE_OVERSHOOT)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_BACK_EASEINOUT
    if (type == 92)
    {
        time *= 2.0;
        if (time < 1.0)
        {
            return value + a * 0.5 * (time * time * (BOUNCE_OVERSHOOT_IN_OUT_PLUS * time - BOUNCE_OVERSHOOT_IN_OUT))
                + repeats * a;
        }
        time -= 2.0;
        return value + a * 0.5 * (time * time * (BOUNCE_OVERSHOOT_IN_OUT_PLUS * time + BOUNCE_OVERSHOOT_IN_OUT) + 2.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_BOUNCE_EASEOUT
    if (type == 100)
    {
        if (time < 1.0 / 2.75)
        {
            return value + a * (7.5625 * time * time)
                + repeats * a;
        }
        else if (time < 2.0 / 2.75)
        {
            time -= 1.5 / 2.75;
            return value + a * (7.5625 * time * time + 0.75)
                + repeats * a;
        }
        else if (time < 2.5 / 2.75)
        {
            time -= 2.25 / 2.75;
            return value + a * (7.5625 * time * time + 0.9375)
                + repeats * a;
        }
        else
        {
            time -= 2.625 / 2.75;
            return value + a * (7.5625 * time * time + 0.984375)
                + repeats * a;
        }
    }
    #endif
    #ifdef FEATURE_BOUNCE_EASEIN
    if (type == 101)
    {
        time = 1.0 - time;
        if (time < 1.0 / 2.75)
        {
            return value + a * (1.0 - 7.5625 * time * time)
                + repeats * a;
        }
        else if (time < 2.0 / 2.75)
        {
            time -= 1.5 / 2.75;
            return value + a * (1.0 - (7.5625 * time * time + 0.75))
                + repeats * a;
        }
        else if (time < 2.5 / 2.75)
        {
            time -= 2.25 / 2.75;
            return value + a * (1.0 - (7.5625 * time * time + 0.9375))
                + repeats * a;
        }
        else
        {
            time -= 2.625 / 2.75;
            return value + a * (1.0 - (7.5625 * time * time + 0.984375))
                + repeats * a;
        }
    }
    #endif
    #ifdef FEATURE_BOUNCE_EASEINOUT
    if (type == 102)
    {
        bool reverse = false;
        if (time < 0.5)
        {
            time = 1.0 - time * 2.0;
            reverse = true;
        }
        else
        {
            time = time * 2.0 - 1.0;
        }
        if (time < 1.0 / 2.75)
        {
            time = 7.5625 * time * time;
        }
        else if (time < 2.0 / 2.75)
        {
            time -= 1.5 / 2.75;
            time = 7.5625 * time * time + 0.75;
        }
        else if (time < 2.5 / 2.75)
        {
            time -= 2.25 / 2.75;
            time = 7.5625 * time * time + 0.9375;
        }
        else
        {
            time -= 2.625 / 2.75;
            time = 7.5625 * time * time + 0.984375;
        }
        if (reverse)
        {
            return value + a * (1.0 - time) * 0.5
                + repeats * a;
        }
        return value + a * (time * 0.5 + 0.5)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_STEPPED
    if (type == 110)
    {
        return value + a * floor(time + 0.5)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_SMOOTHSTEP_EASEOUT
    if (type == 120)
    {
        return value + a * (smoothstep(0.0, 1.0, time / 2.0 + 0.5) * 2.0 - 1.0)
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_SMOOTHSTEP_EASEIN
    if (type == 121)
    {
        return value + a * smoothstep(0.0, 1.0, time / 2.0) * 2.0
            + repeats * a;
    }
    #endif
    #ifdef FEATURE_SMOOTHSTEP_EASEINOUT
    if (type == 122)
    {
        return value + a * smoothstep(0.0, 1.0, time)
            + repeats * a;
    }
    #endif
    return value;
}
struct Frame {
    vec2 position;
    vec2 size;
    vec2 offset;
};
Frame getFrame (float frame)
{
    float index1 = floor(frame) * 3.0;
    float index2 = index1 + 1.0;
    float index3 = index1 + 2.0;
    float width = uFrameDataResolution.x;
    float x = mod(index1, width);
    float y = floor(index1 / width);
    vec4 texelUV = texture2D(
        uFrameDataTexture,
        vec2(x + 0.5, y + 0.5) / uFrameDataResolution
    );
    x = mod(index2, width);
    y = floor(index2 / width);
    vec4 texelWH = texture2D(
        uFrameDataTexture,
        vec2(x + 0.5, y + 0.5) / uFrameDataResolution
    );
    x = mod(index3, width);
    y = floor(index3 / width);
    vec4 texelOrigin = texture2D(
        uFrameDataTexture,
        vec2(x + 0.5, y + 0.5) / uFrameDataResolution
    );
    return Frame(
        vec2(
            texelUV.r + texelUV.g * 256.0,
            texelUV.b + texelUV.a * 256.0
        ) * 255.0,
        vec2(
            texelWH.r + texelWH.g * 256.0,
            texelWH.b + texelWH.a * 256.0
        ) * 255.0,
        vec2(
            texelOrigin.r + texelOrigin.g * 256.0,
            texelOrigin.b + texelOrigin.a * 256.0
        ) * 255.0 - 32768.0
    );
}
void main ()
{
    float positionX = animate(inPositionX);
    float positionY = animate(inPositionY);
    float rotation = animate(inRotation);
    float scaleX = animate(inScaleX);
    float scaleY = animate(inScaleY);
    float frame = animate(inFrame);
    float tintBlend = animate(inTintBlend);
    float alpha = animate(inAlpha);
    vec2 origin = inOriginAndTintModeAndCreationTime.xy;
    float tintMode = inOriginAndTintModeAndCreationTime.z;
    float scrollFactorX = inScrollFactor.x;
    float scrollFactorY = inScrollFactor.y;
    Frame frameData = getFrame(frame);
    vec2 uv = frameData.position / uDiffuseResolution;
    vec2 wh = frameData.size / uDiffuseResolution;
    float u = uv.s;
    float v = uv.t;
    float w = wh.s;
    float h = wh.t;
    float width = frameData.size.s;
    float height = frameData.size.t;
    vec4 tint = inTintTL;
    float x = -origin.x;
    float y = -origin.y;
    if (inVertex == 0.0)
    {
        y = 1.0 - origin.y;
        v += h;
        tint = inTintBL;
    }
    else if (inVertex == 2.0)
    {
        x = 1.0 - origin.x;
        y = 1.0 - origin.y;
        u += w;
        v += h;
        tint = inTintBR;
    }
    else if (inVertex == 3.0)
    {
        x = 1.0 - origin.x;
        u += w;
        tint = inTintTR;
    }
    vec3 position = vec3(
        (x * width - frameData.offset.x) * scaleX,
        (y * height - frameData.offset.y) * scaleY,
        1.0
    );
    mat3 viewMatrix = uViewMatrix * mat3(
        1.0, 0.0, 0.0,
        0.0, 1.0, 0.0,
        uCameraScrollAndAlpha.x * (1.0 - scrollFactorX), uCameraScrollAndAlpha.y * (1.0 - scrollFactorY), 1.0
    );
    float sine = sin(rotation);
    float cosine = cos(rotation);
    mat3 transformMatrix = mat3(
        cosine, sine, 0.0,
        -sine, cosine, 0.0,
        positionX, positionY, 1.0
    );
    position = viewMatrix * transformMatrix * position;
    alpha *= uCameraScrollAndAlpha.z;
    tint.a *= alpha;
    if (uRoundPixels == 1 && rotation == 0.0 && scaleX == 1.0 && scaleY == 1.0)
    {
        position.xy = floor(position.xy + ROUND_BIAS);
    }
    gl_Position = uProjectionMatrix * vec4(position.xy, 1.0, 1.0);
    outTexCoord = vec2(u, 1.0 - v);
    outTint = mix(vec4(1.0, 1.0, 1.0, tint.a), tint, tintBlend);
    outTintEffect = vec4(0.0, 0.0, 0.0, tintMode * 255.0); // Denormalize tint mode to an integer.
    #pragma phaserTemplate(vertexProcess)
}`})),Br=e(((e,t)=>{var n=A(),r=F(),i=x(),a=C(),o=We(),s=$e(),c=tt(),l=rt(),u=at(),d=ot(),f=ct(),p=lt(),m=dt(),h=pt(),g=ht(),_=vt(),v=Z(),y=Ge(),b=Q(),S=Rr();t.exports=new i({Extends:b,initialize:function(e,t,i){var s=e.renderer,c=a(t||{},this.defaultConfig),l=c.name;this._completeLayout(c),b.call(this,l,e),this.config=c,this.gameObject=i,this.instanceBufferLayout=new y(s,c.instanceBufferLayout,null),this.vertexBufferLayout=new y(s,c.vertexBufferLayout,null);var u=this.vertexBufferLayout.buffer,d=u.viewU8;if(d[0]=0,d[1]=1,d[2]=2,d[3]=3,u.update(),this.programManager=new o(s,[this.vertexBufferLayout,this.instanceBufferLayout],this.indexBuffer),this.programManager.setBaseShader(c.shaderName,c.vertexSource,c.fragmentSource),c.shaderAdditions)for(var f=0;f<c.shaderAdditions.length;f++){var p=c.shaderAdditions[f];this.programManager.addAddition(p)}if(c.shaderFeatures)for(f=0;f<c.shaderFeatures.length;f++)this.programManager.addFeature(c.shaderFeatures[f]);this._calcMatrix=new n,this._lightVector=new r},defaultConfig:{name:`SubmitterSpriteGPULayer`,count:0,shaderName:`SpriteGPULayer`,vertexSource:zr(),fragmentSource:S,shaderAdditions:[p(),m(),_(!0),d(1),h(),l(),u(!0),g(!0),f(!0),c(!0),s(!0)],instanceBufferLayout:{usage:`STATIC_DRAW`,instanceDivisor:1,layout:[{name:`inPositionX`,size:4},{name:`inPositionY`,size:4},{name:`inRotation`,size:4},{name:`inScaleX`,size:4},{name:`inScaleY`,size:4},{name:`inAlpha`,size:4},{name:`inFrame`,size:4},{name:`inTintBlend`,size:4},{name:`inTintBL`,size:4,type:`UNSIGNED_BYTE`,normalized:!0},{name:`inTintTL`,size:4,type:`UNSIGNED_BYTE`,normalized:!0},{name:`inTintBR`,size:4,type:`UNSIGNED_BYTE`,normalized:!0},{name:`inTintTR`,size:4,type:`UNSIGNED_BYTE`,normalized:!0},{name:`inOriginAndTintModeAndCreationTime`,size:4},{name:`inScrollFactor`,size:2}]},vertexBufferLayout:{usage:`STATIC_DRAW`,count:4,layout:[{name:`inVertex`,type:`UNSIGNED_BYTE`}]}},_completeLayout:function(e){var t=e.vertexBufferLayout;e.vertexBufferLayout={},e.vertexBufferLayout.usage=t.usage,e.vertexBufferLayout.count=t.count,e.vertexBufferLayout.layout=[];for(var n=e.vertexBufferLayoutRemove||[],r=0;r<t.layout.length;r++){var i=t.layout[r];n.indexOf(i.name)===-1&&(e.vertexBufferLayout.layout[r]={name:i.name,size:i.size||1,type:i.type||`FLOAT`,normalized:i.normalized||!1})}if(e.vertexBufferLayoutAdd){var a=e.vertexBufferLayoutAdd||[];for(r=0;r<a.length;r++){var o=a[r];e.vertexBufferLayout.layout.push({name:o.name,size:o.size||1,type:o.type||`FLOAT`,normalized:o.normalized||!1})}}for(t=e.instanceBufferLayout,e.instanceBufferLayout={},e.instanceBufferLayout.usage=t.usage,e.instanceBufferLayout.instanceDivisor=t.instanceDivisor,e.instanceBufferLayout.layout=[],n=e.instanceBufferLayoutRemove||[],r=0;r<t.layout.length;r++)i=t.layout[r],n.indexOf(i.name)===-1&&(e.instanceBufferLayout.layout[r]={name:i.name,size:i.size||1,type:i.type||`FLOAT`,normalized:i.normalized||!1});if(e.instanceBufferLayoutAdd)for(a=e.instanceBufferLayoutAdd||[],r=0;r<a.length;r++)o=a[r],e.instanceBufferLayout.layout.push({name:o.name,size:o.size||1,type:o.type||`FLOAT`,normalized:o.normalized||!1})},setupUniforms:function(e){var t=e.camera,n=this.programManager,r=this.gameObject;n.setUniform(`uRoundPixels`,t.roundPixels),n.setUniform(`uResolution`,[e.width,e.height]),e.renderer.setProjectionMatrixFromDrawingContext(e),n.setUniform(`uProjectionMatrix`,e.renderer.projectionMatrix.val);var i=t.matrixCombined;n.setUniform(`uViewMatrix`,[i.a,i.b,0,i.c,i.d,0,i.tx,i.ty,1]),n.setUniform(`uCameraScrollAndAlpha`,[t.scrollX,t.scrollY,r.alpha]),n.setUniform(`uTime`,r.timeElapsed),n.setUniform(`uDiffuseResolution`,[r.frame.source.width,r.frame.source.height]),n.setUniform(`uFrameDataResolution`,[r.frameDataTexture.width,r.frameDataTexture.height]),n.setUniform(`uGravity`,r.gravity),n.setUniform(`uMainSampler[0]`,0),n.setUniform(`uFrameDataTexture`,1);var a=r.texture.source[0].glTexture;n.setUniform(`uMainResolution[0]`,[a.width,a.height]),v.updateLightingUniforms(r.lighting,e,n,2,this._lightVector,r.selfShadow.enabled,r.selfShadow.penumbra,r.selfShadow.diffuseFlatThreshold)},updateRenderOptions:function(e){var t=this.programManager,n=e.alphaStrategy,r=t.getAdditionsByTag(`ALPHA_DISCARD`)[0];if(r){var i=n===`keep`,a=n===`dither`,o=typeof n==`number`?n:void 0;t.replaceAddition(r.name,s(i,a,o))}for(var c=this.gameObject.lighting,l=t.getAdditionsByTag(`LIGHTING`),u=0;u<l.length;u++)l[u].disable=!c;if(c){var d=t.getAddition(`DefineLights`);d&&(d.additions.fragmentDefine=`#define LIGHT_COUNT `+this.manager.renderer.config.maxLights)}var f=t.getAddition(`SmoothPixelArt`);if(f){var p=this.gameObject.texture.smoothPixelArt;p===null&&(p=this.gameObject.scene.game.config.smoothPixelArt),f.disable=!p}t.clearFeatures();var m=this.gameObject.getShaderFeatures();for(u=0;u<m.length;u++)t.addFeature(m[u]);this.gameObject.selfShadow.enabled&&t.addFeature(`SELFSHADOW`)},run:function(e){var t,n=this.gameObject;if(n.memberCount!==0){this.manager.startStandAloneRender(),this.onRunBegin(e);var r=n.bufferUpdateSegments;if(r>0){var i=this.instanceBufferLayout.buffer,a=n.memberCount,o=Math.floor(a/n.bufferUpdateSegmentSize),s=!0;for(t=0;t<=o;t++)if(!(1<<t&r)){s=!1;break}if(r===n.MAX_BUFFER_UPDATE_SEGMENTS_FULL||a<=n.bufferUpdateSegmentSize||s)i.update();else{var c=n.bufferUpdateSegmentSize,l=c*this.instanceBufferLayout.layout.stride;for(t=0;t<32&&t*c<a;t++)r&1<<t&&i.update(l,t*l)}n.clearAllSegmentsNeedUpdate()}var u=[n.frame.source.glTexture,n.frameDataTexture];if(n.lighting){var d=n.texture.dataSource[n.frame.sourceIndex];d=d?d.glTexture:this.manager.renderer.normalTexture,u[2]=d}this.updateRenderOptions(e);var f=this.programManager,p=f.getCurrentProgramSuite();if(p){var m=p.program,h=p.vao;this.setupUniforms(e),f.applyUniforms(m),this.manager.renderer.drawInstancedArrays(e,u,m,h,0,4,n.memberCount)}this.onRunEnd(e)}}})})),Vr=e(((e,t)=>{t.exports=new(x())({initialize:function(e){this.pluginManager=e,this.game=e.game},init:function(){},start:function(){},stop:function(){},destroy:function(){this.pluginManager=null,this.game=null,this.scene=null,this.systems=null}})})),Hr=e(((e,t)=>{var n=Vr(),r=x(),i=te();t.exports=new r({Extends:n,initialize:function(e,t,r){n.call(this,t),this.scene=e,this.systems=e.sys,this.pluginKey=r,e.sys.events.once(i.BOOT,this.boot,this)},boot:function(){},destroy:function(){this.pluginManager=null,this.game=null,this.scene=null,this.systems=null}})})),Ur=e(((e,t)=>{t.exports={BasePlugin:Vr(),DefaultPlugins:he(),PluginCache:me(),PluginManager:ur(),ScenePlugin:Hr()}})),Wr=e(((e,t)=>{t.exports={Canvas:ge(),WebGL:Ae()}})),Gr=e(((e,t)=>{t.exports={CanvasRenderer:De(),GetBlendModes:Ee(),SetTransform:mr()}})),Kr=e(((e,t)=>{t.exports={BYTE:{enum:5120,size:1},UNSIGNED_BYTE:{enum:5121,size:1},SHORT:{enum:5122,size:2},UNSIGNED_SHORT:{enum:5123,size:2},INT:{enum:5124,size:4},UNSIGNED_INT:{enum:5125,size:4},FLOAT:{enum:5126,size:4}}})),qr=e(((e,t)=>{t.exports=`#define SHADER_NAME PHASER_COLORMATRIX_FS
precision mediump float;
uniform sampler2D uMainSampler;
uniform float uColorMatrix[20];
uniform float uAlpha;
varying vec2 outTexCoord;
void main ()
{
    vec4 c = texture2D(uMainSampler, outTexCoord);
    if (uAlpha == 0.0)
    {
        gl_FragColor = c;
        return;
    }
    if (c.a > 0.0)
    {
        c.rgb /= c.a;
    }
    vec4 result;
    result.r = (uColorMatrix[0] * c.r) + (uColorMatrix[1] * c.g) + (uColorMatrix[2] * c.b) + (uColorMatrix[3] * c.a) + uColorMatrix[4];
    result.g = (uColorMatrix[5] * c.r) + (uColorMatrix[6] * c.g) + (uColorMatrix[7] * c.b) + (uColorMatrix[8] * c.a) + uColorMatrix[9];
    result.b = (uColorMatrix[10] * c.r) + (uColorMatrix[11] * c.g) + (uColorMatrix[12] * c.b) + (uColorMatrix[13] * c.a) + uColorMatrix[14];
    result.a = (uColorMatrix[15] * c.r) + (uColorMatrix[16] * c.g) + (uColorMatrix[17] * c.b) + (uColorMatrix[18] * c.a) + uColorMatrix[19];
    c.rgb *= c.a;
    result.rgb *= result.a;
    gl_FragColor = mix(c, result, uAlpha);
}`})),Jr=e(((e,t)=>{t.exports={ApplyAlphaDiscard:Qe(),ApplyLighting:et(),ApplyTint:nt(),BoundedSampler:He(),ColorMatrixFrag:qr(),DefineBlockyTexCoord:_t(),DefineLights:it(),DefineTexCoordFrameClamp:jt(),FilterBarrelFrag:Ut(),FilterBlendFrag:Gt(),FilterBlockyFrag:qt(),FilterBlurHighFrag:Xt(),FilterBlurLowFrag:Qt(),FilterBlurMedFrag:en(),FilterBokehFrag:nn(),FilterColorMatrixFrag:an(),FilterCombineColorMatrixFrag:sn(),FilterDisplacementFrag:ln(),FilterGlowFrag:dn(),FilterGradientMapFrag:pn(),FilterImageLightFrag:gn(),FilterKeyFrag:vn(),FilterMaskFrag:bn(),FilterNormalToolsFrag:Sn(),FilterPanoramaBlurFrag:wn(),FilterPixelateFrag:Dn(),FilterQuantizeFrag:kn(),FilterShadowFrag:Mn(),FilterThresholdFrag:Pn(),FilterVignetteFrag:In(),FilterWipeFrag:Rn(),FlatFrag:Tt(),FlatVert:Et(),GetNormalFromMap:st(),GetTexRes:ut(),GetTexture:ft(),GradientFrag:Sr(),MultiFrag:Xe(),MultiVert:Ze(),NoiseFrag:Dr(),NoiseSimplex2DFrag:jr(),NoiseSimplex3DFrag:Mr(),NoiseWorley2DFrag:Or(),NoiseWorley3DFrag:kr(),NoiseWorley4DFrag:Ar(),OutInverseRotation:mt(),PointLightFrag:Ke(),PointLightVert:qe(),Ramp:mn(),ShaderQuadFrag:wr(),ShaderQuadVert:Cr(),ShapeFrag:Ct(),ShapeVert:wt(),SimpleTextureVert:Ve(),SkyFrag:Ir(),SkyStarsFrag:Nr(),SkyStarsVert:Pr(),SpriteGPULayerFrag:Rr(),SpriteGPULayerVert:zr(),TilemapGPULayerFrag:Jn(),TilemapGPULayerVert:Yn()}})),Yr=e(((e,t)=>{t.exports={MakeAnimLength:Kn(),MakeApplyLighting:tt(),MakeApplyTint:rt(),MakeBoundedSampler:Ue(),MakeDefineLights:at(),MakeDefineTexCount:ot(),MakeFlatNormal:xt(),MakeGetNormalFromMap:ct(),MakeGetTexCoordOut:lt(),MakeGetTexRes:dt(),MakeGetTexture:pt(),MakeOutFrame:At(),MakeOutInverseRotation:ht(),MakeRotationDatum:gt(),MakeSampleNormal:qn(),MakeShapeGradient:St(),MakeSmoothPixelArt:vt(),MakeTexCoordFrameClamp:Mt(),MakeTexCoordFrameWrap:Nt()}})),Xr=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`SubmitterTilemapGPULayer`]])})),Zr=e(((e,t)=>{t.exports=new(q())([[`Submitter`,`SubmitterTile`],[`BatchHandler`,`BatchHandlerTileSprite`],[`Transformer`,`TransformerTile`]])})),Qr=e(((e,t)=>{t.exports={DefaultBitmapTextNodes:pr(),DefaultBlitterNodes:hr(),DefaultGraphicsNodes:gr(),DefaultGraphicsSDFNodes:_r(),DefaultImageNodes:dr(),DefaultParticleEmitterNodes:vr(),DefaultPointLightNodes:Lr(),DefaultQuadNodes:xr(),DefaultRopeNodes:yr(),DefaultStampNodes:br(),DefaultTilemapGPULayerNodes:Xr(),DefaultTilemapLayerNodes:Zr(),DefaultTileSpriteNodes:fr()}})),$r=e(((e,t)=>{t.exports={BaseFilter:Be(),BaseFilterShader:$(),BatchHandler:Je(),BatchHandlerPointLight:Ye(),BatchHandlerQuad:yt(),BatchHandlerQuadSingle:bt(),BatchHandlerShape:Ot(),BatchHandlerStrip:kt(),BatchHandlerTileSprite:Pt(),BatchHandlerTri:Ft(),BatchHandlerTriFlat:Dt(),Camera:It(),Defaults:Qr(),DrawLine:Lt(),DynamicTextureHandler:Rt(),FillCamera:zt(),FillPath:Bt(),FillRect:Vt(),FillTri:Ht(),FilterBarrel:Wt(),FilterBlend:Kt(),FilterBlur:Yt(),FilterBlurHigh:Zt(),FilterBlurLow:$t(),FilterBlurMed:tn(),FilterBokeh:rn(),FilterColorMatrix:on(),FilterCombineColorMatrix:cn(),FilterDisplacement:un(),FilterGlow:fn(),FilterGradientMap:hn(),FilterImageLight:_n(),FilterKey:yn(),FilterMask:xn(),FilterNormalTools:Cn(),FilterPanoramaBlur:Tn(),FilterParallelFilters:En(),FilterPixelate:On(),FilterQuantize:An(),FilterSampler:jn(),FilterShadow:Nn(),FilterThreshold:Fn(),FilterVignette:Ln(),FilterWipe:zn(),ListCompositor:Bn(),RebindContext:Vn(),RenderNode:Q(),StrokePath:Hn(),SubmitterMeshToQuad:Wn(),SubmitterQuad:Un(),SubmitterSkyStars:Fr(),SubmitterSpriteGPULayer:Br(),SubmitterTile:Gn(),SubmitterTilemapGPULayer:Xn(),SubmitterTileSprite:Zn(),TexturerImage:Qn(),TexturerTileSprite:$n(),TransformerImage:er(),TransformerStamp:tr(),TransformerTile:nr(),TransformerTileSprite:rr(),TransformerVertex:ir(),YieldContext:ar()}})),ei=e(((e,t)=>{t.exports={WebGLGlobalWrapper:Ne(),WebGLBufferWrapper:je(),WebGLProgramWrapper:Pe(),WebGLShaderSetterWrapper:Fe(),WebGLTextureWrapper:fe(),WebGLTextureUnitsWrapper:Ie(),WebGLFramebufferWrapper:Le(),WebGLVAOWrapper:Re(),WebGLVertexBufferLayoutWrapper:Ge()}})),ti=e(((e,t)=>{var n=Kr(),r=k(),i={Shaders:Jr(),ShaderAdditionMakers:Yr(),DrawingContext:ke(),DrawingContextPool:sr(),ProgramManager:We(),RenderNodes:$r(),ShaderProgramFactory:cr(),Utils:Z(),WebGLRenderer:lr(),Wrappers:ei()};i=r(!1,i,n),t.exports=i})),ni=e(((e,t)=>{t.exports={Events:Te(),Snapshot:Wr()},t.exports.Canvas=Gr(),t.exports.WebGL=ti()})),ri=e(((e,t)=>{t.exports=function(e){var t=0;if(!Array.isArray(e))t=e;else for(var n=0;n<e.length;n++)t|=e[n];return t}})),ii=e(((e,t)=>{var n=ri();t.exports={setCollisionCategory:function(e){var t=this.body?this.body:this;return t.collisionCategory=e,this},willCollideWith:function(e){return((this.body?this.body:this).collisionMask&e)!==0},addCollidesWith:function(e){var t=this.body?this.body:this;return t.collisionMask|=e,this},removeCollidesWith:function(e){var t=this.body?this.body:this;return t.collisionMask&=~e,this},setCollidesWith:function(e){var t=this.body?this.body:this;return t.collisionMask=n(e),this},resetCollisionCategory:function(){var e=this.body?this.body:this;return e.collisionCategory=1,e.collisionMask=0x7fffffff,this}}})),ai=e(((e,n)=>{Y();var r=_(),a=k(),d={Actions:t(),Animations:o(),BlendModes:X(),Cache:y(),Cameras:v(),Core:i(),Class:x(),Curves:c(),Data:l(),Display:s(),DOM:u(),Events:m(),Filters:f(),Game:g(),GameObjects:P(),Geom:W(),Input:z(),Loader:V(),Math:B(),Plugins:Ur(),Renderer:ni(),Scale:se(),ScaleModes:de(),Scene:le(),Scenes:ae(),Structs:ne(),Textures:re(),Tilemaps:oe(),Time:ie(),TintModes:pe(),Tweens:E(),Utils:D()};d.Sound=ce(),d=a(!1,d,r),n.exports=d,globalThis.Phaser=d}));export{lr as A,X as B,gr as C,fr as D,pr as E,me as F,pe as I,Z as L,ke as M,De as N,dr as O,he as P,fe as R,_r as S,mr as T,Sr as _,Br as a,yr as b,Fr as c,Ar as d,kr as f,Tr as g,Er as h,Xr as i,mn as j,ur as k,Mr as l,Dr as m,ii as n,Lr as o,Or as p,Zr as r,Ir as s,ai as t,jr as u,xr as v,hr as w,vr as x,br as y,de as z};