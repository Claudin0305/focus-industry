import LaunchCountdown from "@/components/lauch-count-down"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone } from "lucide-react"
import Image from "next/image"



export default function ComingSoonPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f8f9fb] p-6">
      <Card className="max-w-xl w-full p-8 shadow-xl rounded-2xl text-center">
        <CardContent>
          <div className="flex justify-center mb-4">
            <Image
              src="/logo.png"
              alt="Focus Industry Logo"
              width={120} // équivalent à w-24 (24 * 4 = 96px)
              height={120} // équivalent à h-24

            />
          </div>
          <h1 className="text-4xl font-bold mb-2 text-[#04092f]">Focus Industry</h1>
          <p className="text-gray-500 mb-6 text-lg">Notre site sera bientôt disponible !</p>
          <LaunchCountdown />
          <div className="space-y-3 mt-4 text-sm text-gray-600">
            <div className="flex items-center justify-center gap-2">
              <a
                href="https://wa.me/50940803018"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 cursor-pointer"
              >
                <Phone className="w-4 h-4 text-[#3a9bdc]" />
                <span>+509 4080 3018</span>
              </a>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-4 h-4 text-[#3a9bdc]" />
              <span>focus.1dustry@gmail.com</span>
            </div>
          </div>
          <a href="mailto:contact@focus-industry.com" className="cursor-pointer">
            <Button className="mt-6 bg-[#3a9bdc] text-white font-bold hover:bg-[#3486bd]">
              Nous Contacter
            </Button>
          </a>
        </CardContent>
      </Card>
    </main>
  )
}
