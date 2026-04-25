import Image from "next/image";

export default function Home() {
  return (
     
     <div className=":overflow-y-hidden overflow-x-hidden relative flex min-h-screen items-center justify-center bg-rgb(16, 16, 16)">
      <footer className="bg-rgb (16,16,16) text-gray-500 p-4 absolute bottom-0 w-full text-sm flex items-center gap-4 justify-center">
        © 2026
        <a href="#" className="hover:text-gray-300 transition">Threads</a>
        <a href="#" className="hover:text-gray-300 transition">Terms</a>
        <a href="#" className="hover:text-gray-300 transition">Privacy Policy</a>
        <a href="#" className="hover:text-gray-300 transition">Cookies Policy</a>
        <a href="#" className="hover:text-gray-300 transition">Report a Problem</a>
      
      </footer>
      <div className="bg-rgb(16, 16, 16) p-2 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-268x21 font-bold text-center mb-6">Log in with your Instagram account</h1>
        <form className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            className="bg-neutral-900 border border-gray-700 p-4 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="bg-neutral-900 border border-gray-700 p-4 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-gray-500"
          />

          <button className="bg-white text-black p-5 rounded-full font-bold hover:bg-gray-200 transition-colors text-center">
            Login
          </button>
         <button type="button" className="text-gray-500 mt-2 hover:text-white cursor-pointer text-sm">
  Forgot password?
</button>

<div className="bg-[url(/images/homebackground.webp)] lg:h-1785 w-515 absolute -top-18 -left-30 -right-10 bg-no-repeat">
</div>

<div className="bg-rgb(16, 16, 16) p-2 rounded-2xl shadow-md w-full max-w-sm">
 <h2 className="text-100.02x53 text-center mt-2 text-gray-500"> ─── or ─── </h2>
</div>

< button className="w-full max-w-md border border-gray-600 rounded-xl p-1 hover:bg-white/10 transition">
<div className="border border-transparent rounded-xl p-2 w-full max-w-md">
  
  <div className="flex items-center justify-between">
    
    {/* Left side (icon + text) */}
    <div className="flex items-center gap-5">
      <img src="/images/instagram.svg" alt="ig" className="w-15 h-15" />
      <span className="text-white font-bold">
        Continue with Instagram
      </span>
    </div>

    {/* Right side (arrow) */}
    <span className="text-white text-xl ">&gt;</span>

  </div>

</div>
</button>


        </form>
        
      </div>
    </div>
    
    

  );
}
