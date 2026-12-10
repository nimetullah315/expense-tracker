
const Total = ({total}) => {
  return (
 <div className="mt-6 mb-3">
          <span className="text-sm text-slate-300 mr-2">Total:</span>

          <span className="inline-block rounded-xl border border-slate-700 bg-slate-800 px-3 py-1 font-semibold">
            ${total.toFixed(2)}
          </span>
        </div>  )
}

export default Total