import Container from "../reuse/container";
import Alink from "../reuse/lien";
import { Logo } from "../reuse/yuma";

const navLink = [
  {marq:"Resume", lien: "#Resume"}, 
  {marq:"Services", lien: "#Service"}, 
  {marq:"Projets", lien: "#Projet"}, 
  {marq:"Contact", lien: "#Contact"}
]

function NavBar() {
  return (
    <nav className="w-full">
      <Container parent="nav" className="flex-between">
        <div className="w-34">
          <Logo mode="light" />
        </div>
        <div className="flex items-center gap-10">
          {navLink.map(lien => (
            <Alink key={lien.marq} href={lien.lien} variant="neutral">
              {lien.marq}
            </Alink>
          ))}
        </div>
      </Container>
    </nav>
  )
}

export default NavBar