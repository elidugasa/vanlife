export async function getVans() {
    const res = await fetch('/api/vans');
    if (!res.ok) {
    throw{
        message:"Failed to fetch vans data",
        status: res.status , 
        statusText: res.statusText
    }
    }
    const dat = await res.json();
    return dat.vans;
}