import Image from 'next/image'

export default function Home() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center p-8">
      <div className="flex items-center justify-center w-full max-w-6xl mx-auto">
        {/* Left side - Logo */}
        <div className="flex-1 flex justify-center items-center">
          <Image
            src="/Logo.svg"
            alt="Baagh Media Logo"
            width={400}
            height={400}
            priority
            className="w-auto h-auto max-w-full max-h-96"
          />
        </div>
        
        {/* Right side - Welcome text */}
        <div className="flex-1 flex justify-center items-center">
          <h1 className="text-5xl font-roboto text-black font-regular">
            Welcome to Baagh Media
          </h1>
        </div>
      </div>
    </main>
  )
} 