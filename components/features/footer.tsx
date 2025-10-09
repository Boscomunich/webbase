import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  Github,
  Facebook,
  MessageCircle,
  Instagram,
  Linkedin,
  ArrowUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 px-6 relative">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-12">
            <div className="flex-shrink-0">
              <Image
                src="/webbase-logo.svg"
                alt="webbase-logo"
                width={80}
                height={80}
                className="object-contain"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3 text-gray-300">
                <Phone className="w-4 h-4" />
                <span className="text-sm">Call us</span>
                <span className="text-sm">+2349030683225</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300">
                <Mail className="w-4 h-4" />
                <span className="text-sm">Email us</span>
                <span className="text-sm">contact@webbase.com.ng</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <h3 className="text-lg font-medium">Reach Out</h3>
            <div className="flex gap-4">
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
                <span className="sr-only">GitHub</span>
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="sr-only">Discord</span>
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-800">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div className="text-gray-400 text-sm max-w-2xl">
              © 2025 webBase Global LTD 23 Awka, Anambra, Nigeria. Proudly
              African, Truly Nigerian
            </div>
            <div className="flex gap-6">
              <Link
                href=""
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Terms of service
              </Link>
              <Link
                href=""
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
