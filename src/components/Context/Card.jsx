import { useContext } from "react"
import { NameContext } from "../../App"


const Card = () => {
    const name = useContext(NameContext)
  return (
    <div>
        hello {name}
    </div>
  )
}

export default Card
