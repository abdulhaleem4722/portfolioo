import { site } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 pt-8 pb-24 text-center text-sm">
      © {new Date().getFullYear()} {site.name}. All rights reserved.
    </footer>
  )
}