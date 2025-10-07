
const C = () => {
  return (
  <>
  <div className="flex w-144 h-64 p-4 bg-gray-200 gap-4">
    <div className="flex w-1/3"><img className="rounded-2xl" src="https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y29kaW5nfGVufDB8fDB8fHww" alt="" /></div>
    <div className="flex flex-col w-2/3 bg-white p-4 rounded items-center justify-between">
        <div className="flex flex-col text-center mx-4 gap-2">
            <h1 className="text-4xl font-bold text-purple-500">Massive Merger</h1>
            <p className="text-sm ">We're joining forces with one of the biggest names in the tech industry</p>
        </div>
        <div className="bg-gray-200 p-2 rounded-2xl px-8"><button>Learn More</button></div>
    </div>
  </div>
  </>
  )
}

export default C
