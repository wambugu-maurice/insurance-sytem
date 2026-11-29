import { Link } from "react-router-dom"


function Unathourized() {
  return (
    <section className="flex justify-center items-center w-full h-screen bg-[#8c8c8c]">
      <div className="flex
       flex-col w-150 h-70 bg-[#e8e8e8] justify-center items-center">
        <h2>This page either doesn't exist or you don't have permission to view it</h2>
        <Link to='/login' className="text-blue-400" replace>Login to view content</Link>
      </div>
    </section>
  )
}

export default Unathourized