'use client'

import { useState } from 'react'
import { PieChart, pieArcLabelClasses } from '@mui/x-charts/PieChart'
import startModeling from '@/lib/model'
import LinkIcon from '@/component/LinkIcon'


export default function Home() {
  const [result, setResult] = useState({bondPercentage: 25, commodityPercentage: 25, equityPercentage: 25, realEstatePercentage: 25, bondAmount: 0, commodityAmount: 0, equityAmount: 0, realEstateAmount: 0, bonds: [''], commodities: [''], equities: [''], realEstates: [''], bondAmountsInDetail: [0], commodityAmountsInDetail: [0], equityAmountsInDetail: [0], realEstateAmountsInDetail: [0], bondReturns: [0], commodityReturns: [0], equityReturns: [0], realEstateReturns: [0], totalReturn: 0})
  const [isResultReady, setIsResultReady] = useState(false)

  const [risk, setRisk] = useState(2)
  const [withdrawal, setWithdrawal] = useState(3)
  const [investmentAmount, setInvestmentAmount] = useState(0)
  const [areBondsPrefered, setAreBondsPrefered] = useState(false)
  const [areCommodityPrefered, setAreCommodityPrefered] = useState(false)
  const [areEquityPrefered, setAreEquityPrefered] = useState(false)
  const [areRealEstatePrefered, setAreRealEstatePrefered] = useState(false)

  const handleChange = (e:any) => {
    setInvestmentAmount(e.target.value);
  }

  const handleSubmit = () => {
    if (investmentAmount <= 0) {
      return
    }
    if (areBondsPrefered == false && areCommodityPrefered == false && areEquityPrefered == false && areRealEstatePrefered == false) {
      return
    }

    const res =  startModeling(investmentAmount, risk, withdrawal, {equities: areEquityPrefered, bonds: areBondsPrefered, realEstate: areRealEstatePrefered, commodities: areCommodityPrefered})
    console.log(res)
    setResult(res)
    setIsResultReady(true)
  }

  return isResultReady ? (
    <main className="flex flex-col items-center justify-center mb-6">
      <div className="flex flex-col md:flex-row justify-center items-center h-[45px] md:h-[25px] w-full bg-[#191E23] border-b border-[#272C32]">
        <span className="text-xs">Parham Akbari Chianeh</span>
      </div>

      <h1 className="text-3xl my-6"><span className="text-[#ED2938]">H</span><span className="text-[#00A1DE]">M</span> ROBO-ADVISOR</h1>
      
      <div className="flex flex-col border border-[#A5ADBB] rounded-md pb-8 w-[340] min[360]:w-[360px] min-[400px]:w-[400px] sm:w-[400px]">
        <div className="bg-gray-500 mb-6 py-4 rounded-t-md">
          <PieChart
            series={[
              {
                arcLabel: (item) => item.value == 0 ? '' : `${item.value}%`,
                arcLabelMinAngle: 5,
                data: [
                  { id: 0, value: result.bondPercentage, label: 'Bond' },
                  { id: 1, value: result.commodityPercentage, label: 'Commodity' },
                  { id: 2, value: result.equityPercentage, label: 'Equity' },
                  { id: 3, value: result.realEstatePercentage, label: 'Real Estate' },
                ],
                highlightScope: { faded: 'global', highlighted: 'item' },
                faded: { innerRadius: 30, additionalRadius: -30, color: 'gray' },
              },
            ]}
            sx={{
              [`& .${pieArcLabelClasses.root}`]: {
                fill: 'white',
                fontSize: '12px',
              },
            }}
            width={370}
            height={200}
          />
        </div>

        <div className="px-4">
          {result.bondPercentage ? <div><span className="font-bold text-sm border-b border-[#A5ADBB] w-full flex justify-between">Bond ETFs<span>${result.bondAmount}</span></span><ul className="mt-2">{result.bonds.map((v, i) => result.bondAmountsInDetail[i] != 0 ? <li className="text-sm flex justify-between" id={`${i}`}>- {v}: <span>{result.bondAmountsInDetail[i]} USD</span></li> : null)}</ul></div> : null }
          {result.commodityPercentage ? <div><span className="font-bold text-sm mt-4 border-b border-[#A5ADBB] w-full flex justify-between">Commodity ETFs<span>${result.commodityAmount}</span></span><ul className="mt-2">{result.commodities.map((v, i) => result.commodityAmountsInDetail[i] != 0 ? <li className="text-sm flex justify-between" id={`${i}`}>- {v}: <span>{result.commodityAmountsInDetail[i]} USD</span></li> : null)}</ul></div> : null }
          {result.equityPercentage ? <div><span className="font-bold text-sm mt-4 border-b border-[#A5ADBB] w-full flex justify-between">Equity ETFs<span>${result.equityAmount}</span></span><ul className="mt-2">{result.equities.map((v, i) => result.equityAmountsInDetail[i] != 0 ? <li className="text-sm flex justify-between" id={`${i}`}>- {v}: <span>{result.equityAmountsInDetail[i]} USD</span></li>  : null)}</ul></div> : null }
          {result.realEstatePercentage ? <div><span className="font-bold text-sm mt-4 border-b border-[#A5ADBB] w-full flex justify-between">Real Estate ETFs<span>${result.realEstateAmount}</span></span><ul className="mt-2">{result.realEstates.map((v, i) => result.realEstateAmountsInDetail[i] != 0 ? <li className="text-sm flex justify-between" id={`${i}`}>- {v}: <span>{result.realEstateAmountsInDetail[i]} USD</span></li> : null)}</ul></div> : null }
        </div>

        <div className="mt-8">
          <h3 className="px-4 font-bold text-sm text-center">Return Report in 3 Years</h3>
          <div className="border-b border-[#A5ADBB]" />
          <div className="px-4">
            {result.bondPercentage ? <div><ul className="mt-2">{result.bonds.map((v, i) => result.bondAmountsInDetail[i] != 0 ? <li className="text-sm flex justify-between" id={`${i}`}>- {v}: <span>{result.bondReturns[i]}%</span></li> : null)}</ul></div> : null }
            {result.commodityPercentage ? <div><ul className="mt-2">{result.commodities.map((v, i) => result.commodityAmountsInDetail[i] != 0 ? <li className="text-sm flex justify-between" id={`${i}`}>- {v}: <span>{result.commodityReturns[i]}%</span></li> : null)}</ul></div> : null }
            {result.equityPercentage ? <div><ul className="mt-2">{result.equities.map((v, i) => result.equityAmountsInDetail[i] != 0 ? <li className="text-sm flex justify-between" id={`${i}`}>- {v}: <span>{result.equityReturns[i]}%</span></li> : null)}</ul></div> : null }
            {result.realEstatePercentage ? <div><ul className="mt-2">{result.realEstates.map((v, i) => result.realEstateAmountsInDetail[i] != 0 ? <li className="text-sm flex justify-between" id={`${i}`}>- {v}: <span>{result.realEstateReturns[i]}%</span></li> : null)}</ul></div> : null }
            <div className="mt-3 border-t border-[#A5ADBB] text-sm flex justify-between">Portfolio return: <span>{(((+investmentAmount) + (+result.totalReturn) - investmentAmount) / investmentAmount * 100).toFixed(2)}%</span></div>
            <div className="text-sm flex justify-between">Portfolio value: <span>{(+investmentAmount) + (+result.totalReturn)} USD</span></div>
          </div>
        </div>
      </div>
    </main>
  ) : (
    <main className="flex flex-col items-center justify-center mb-6">
      <div className="flex flex-col md:flex-row justify-center items-center h-[45px] md:h-[25px] w-full bg-[#191E23] border-b border-[#272C32]">
        <span className="text-xs">Parham Akbari Chianeh</span>
      </div>

      <h1 className="text-3xl my-6"><span className="text-[#ED2938]">H</span><span className="text-[#00A1DE]">M</span> ROBO-ADVISOR</h1>
      
      <div className="flex flex-col border border-[#A5ADBB] rounded-md px-4 py-8 w-[340] min[360]:w-[360px] min-[400px]:w-[400px] sm:w-[400px]">

        <span className="text-sm mb-[5px]">What amount are you able to allocate for investment?</span>
        <input onChange={handleChange} type="number" placeholder="USD" className="bg-[#1D232A] border border-[#A5ADBB] h-[38px] rounded-md w-full mb-8 pl-2 focus:none active:none" />

        <span className="text-sm mb-[5px]">What investment types do you prefer?</span>
        <ul className="flex flex-col w-full justify-between bg-[#191E23] rounded-md mb-8">
            <li onClick={() => setAreBondsPrefered(!areBondsPrefered)} className={areBondsPrefered ? "flex items-center w-full bg-[#272C32] p-2 hover:cursor-pointer rounded-t-md" : "flex items-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32] rounded-t-md" }><span className={areBondsPrefered ? `h-[10px] w-[10px] bg-green-600 mr-[10px] rounded` : `h-[10px] w-[10px] bg-[#A5ADBB] mr-[10px] rounded`}></span>Bond ETFs</li>
            <li onClick={() => setAreCommodityPrefered(!areCommodityPrefered)} className={areCommodityPrefered ? "flex items-center w-full bg-[#272C32] p-2 hover:cursor-pointer" : "flex items-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32]" }><span className={areCommodityPrefered ? `h-[10px] w-[10px] bg-green-600 mr-[10px] rounded` : `h-[10px] w-[10px] bg-[#A5ADBB] mr-[10px] rounded`}></span>Commodity ETFs</li>
            <li onClick={() => setAreEquityPrefered(!areEquityPrefered)} className={areEquityPrefered ? "flex items-center w-full bg-[#272C32] p-2 hover:cursor-pointer" : "flex items-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32]" }><span className={areEquityPrefered ? `h-[10px] w-[10px] bg-green-600 mr-[10px] rounded` : `h-[10px] w-[10px] bg-[#A5ADBB] mr-[10px] rounded`}></span>Equity ETFs</li>
            <li onClick={() => setAreRealEstatePrefered(!areRealEstatePrefered)} className={areRealEstatePrefered ? "flex items-center w-full bg-[#272C32] p-2 hover:cursor-pointer rounded-b-md" : "flex items-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32] rounded-b-md" }><span className={areRealEstatePrefered ? `h-[10px] w-[10px] bg-green-600 mr-[10px] rounded` : `h-[10px] w-[10px] bg-[#A5ADBB] mr-[10px] rounded`}></span>Real Estate ETFs</li>
        </ul>

        <span className="text-sm mb-[5px]">What is your risk tolerance?</span>
        <ul className="flex w-full justify-between bg-[#191E23] rounded-md mb-[2px]">
            <li onClick={() => setRisk(1)} className={risk == 1 ? "flex justify-center w-full bg-[#272C32] p-2 hover:cursor-pointer rounded-md" : "flex justify-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32] rounded-md" }>Conservative</li>
            <li onClick={() => setRisk(2)} className={risk == 2 ? "flex justify-center w-full bg-[#272C32] p-2 hover:cursor-pointer rounded-md" : "flex justify-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32] rounded-md" }>Moderate</li>
            <li onClick={() => setRisk(3)} className={risk == 3 ? "flex justify-center w-full bg-[#272C32] p-2 hover:cursor-pointer rounded-md" : "flex justify-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32] rounded-md" }>Aggressive</li>
        </ul>

        <span className="text-sm mt-[25px]">What is your investment horizon?</span>
        <ul className="flex w-full justify-between bg-[#191E23] rounded-md mb-8">
            <li onClick={() => setWithdrawal(1)} className={withdrawal == 1 ? "flex flex-col items-center justify-center w-full bg-[#272C32] p-2 hover:cursor-pointer rounded-md" : "flex flex-col items-center justify-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32] rounded-md" }>{`< 3`}<span className="text-xs">Short-term</span></li>
            <li onClick={() => setWithdrawal(2)} className={withdrawal == 2 ? "flex flex-col items-center justify-center w-full bg-[#272C32] p-2 hover:cursor-pointer rounded-md" : "flex flex-col items-center justify-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32] rounded-md" }>{`3 - 10`}<span className="text-xs">Medium-term</span></li>
            <li onClick={() => setWithdrawal(3)} className={withdrawal == 3 ? "flex flex-col items-center justify-center w-full bg-[#272C32] p-2 hover:cursor-pointer rounded-md" : "flex flex-col items-center justify-center w-full bg-[#191E23] p-2 hover:cursor-pointer hover:bg-[#272C32] rounded-md" }>{`> 10`}<span className="text-xs">Long-term</span></li>
        </ul>

        <button onClick={handleSubmit} className="text-white bg-[#00A1DE] hover:bg-[#272C32] rounded-md h-10 mt-[15px] w-full">Submit</button>
      </div>
    </main>
  )
}
