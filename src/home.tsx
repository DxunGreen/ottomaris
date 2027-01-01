import IndP from "./components/ui/indented-paragraph"
import { SiteFrame } from "./components/ui/site-frame"

export function Home() {
  return (
    <SiteFrame>
        <div className="flex flex-col gap-5 self-center bg-black px-10 py-10 max-w-200 rounded-sm">
          <header className="text-center">
            <h1 className="text-3xl">Hello!</h1>
          </header>
          <IndP>
            My name is Jane and this is my personal/professional website.
            There isn't too much here at the moment, but I am updating the
            site quite frequently so feel free to stop by often!
          </IndP>
          <p className="font-bold">About Me:</p>
          <IndP>
            I worked as a software engineer for 6 years before deciding to take a leap of faith and
            move to the Pacific Northwest. In my new home, I'm learning the ropes of business
            systems analysis as well as pursuing a graduate certificate in Geographic Information
            Science from Oregon State University. 
          </IndP>
          <IndP>
            Outside of work and classes, I enjoy reading sci-fi, writing poetry, tinkering with
            this website, messing around on synthesizers and drums, taking public transit, and
            exploring the world around me. 
          </IndP>
        </div>
    </SiteFrame>
  )
}

export default Home
