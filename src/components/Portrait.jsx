import { site } from '../data/site'

export default function Portrait() {
  return (
    <img
      src={site.photo}
      alt={site.name}
      className="h-[42vh] max-w-full object-contain object-bottom lg:h-[58vh]"
    />
  )
}