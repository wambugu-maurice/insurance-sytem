

export default function formatDate(serverTimeStamp){
    if(serverTimeStamp?.toDate){
        return serverTimeStamp.toDate().toLocaleDateString("en-GB",{
            day: "numeric",
            month: "short",
            year:"numeric"
        })
    }

    return "-"
}