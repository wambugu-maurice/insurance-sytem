
export default function useSearch(records,searchTerm,fields){
    const search = searchTerm.trim().toLowerCase();
    if(!search) return records
    return records.filter((record)=>
                fields.some((field)=>(
                    record[field]?.toString().toLowerCase().includes(search)
                )))
}