
var configuration={origin:'',host:'',lease:'',hasStyles:true,styleAssets:[],documents:[]};
window.configuration=configuration;
window.instinctFile={initialRoute:'/',route:function(){},asset:function(v){return v;},
  request:function(method,params){
    try{
      if(method==='local.read'){
        var v=window.localStorage.getItem(params&&params.key);
        return Promise.resolve(v==null?{status:'memory',value:null}:{status:'saved',value:v});
      }
      if(method==='local.write'){
        window.localStorage.setItem(params.key,String(params.value));
        return Promise.resolve({status:'saved'});
      }
    }catch(e){}
    return Promise.resolve({status:'unavailable'});
  },live:{}};
try{window.localStorage.getItem('__probe');}catch(e){
  var _m={};
  Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:function(k){return Object.prototype.hasOwnProperty.call(_m,k)?_m[k]:null;},setItem:function(k,v){_m[k]=String(v);},removeItem:function(k){delete _m[k];},clear:function(){_m={};},key:function(i){return Object.keys(_m)[i]||null;},get length(){return Object.keys(_m).length;}}});
}
