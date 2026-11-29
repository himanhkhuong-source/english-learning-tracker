import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const projectUrl = "https://ccoupclhbmooufiiefnr.supabase.co";
const publishableKey = "sb_publishable_hjwyJxKJXuavwK1W4Eg9lQ_V-5n1uVk";
export const supabase = createClient(projectUrl, publishableKey, { auth: { persistSession: true, autoRefreshToken: true } });
function escapeHtml(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
let currentUser=null;
async function refresh(){try{const {data}=await supabase.auth.getUser();currentUser=data.user||null;}catch{currentUser=null;}draw();}
function draw(){
const slot=document.getElementById("globalAuth");
if(!slot)return;
slot.innerHTML=currentUser?
'<span class="auth-user" title="'+escapeHtml(currentUser.email)+'">'+escapeHtml((currentUser.email||"Teacher").split("@")[0])+'</span><button type="button" class="auth-button" id="globalSignOut">Sign out</button>':
'<a class="auth-button auth-primary" href="./login.html?next='+encodeURIComponent(location.pathname.split("/").pop()||"index.html")+'">Sign in</a>';
slot.querySelector("#globalSignOut")?.addEventListener("click",async()=>{await supabase.auth.signOut();currentUser=null;draw();if(location.pathname.endsWith("ai-grading.html"))location.reload();});
}
const observer=new MutationObserver(()=>{const slot=document.getElementById("globalAuth");if(slot&&slot.dataset.bound!=="yes"){slot.dataset.bound="yes";draw();}});
observer.observe(document.body,{childList:true,subtree:true});
supabase.auth.onAuthStateChange(()=>{setTimeout(refresh,0)});
refresh();
