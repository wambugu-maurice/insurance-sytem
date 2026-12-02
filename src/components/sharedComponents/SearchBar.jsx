import { Input } from "../ui/input"
function SearchBar({searchTerm,setSearchTerm}) {
  return (
    <div>
      <Input type="search" className="bg-black text-white" value={searchTerm}
      onChange={(e)=>setSearchTerm(e.target.value)}/>
    </div>
  )
}

export default SearchBar