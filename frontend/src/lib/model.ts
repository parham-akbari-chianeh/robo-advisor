const model = {
    conservative: {
        bonds: 50,
        commodities: 10,
        equities: 20,
        realEstate: 20,

        dividend: {
            bonds: ['BND', 'AGG', 'SCHZ'],
            commodities: ['GLD', 'IAU', 'DBC'],
            equities: ['VIG', 'DVY', 'SCHD'],
            realEstates: ['VNQ', 'SCHH', 'IYR'],
        },
        nonDividend: {
            bonds: ['BIL', 'SHV', 'VGSH'],
            equities: ['USMV', 'SPLV', 'LGLV'],
            commodities: ['SIVR', 'GCC', 'USO'],
            realEstates: ['INDS', 'NURE', 'SRVR'],
        },
    },
    moderate: {
        bonds: 30,
        commodities: 10,
        equities: 40,
        realEstate: 20,

        dividend: {
            bonds: ['VCIT', 'LQD', 'SPIB'],
            commodities: ['DBA', 'GSG', 'XME'],
            equities: ['DGRO', 'VYM', 'SPYD'],
            realEstates: ['ICF', 'RWR', 'JRI'],
        },
        nonDividend: {
            bonds: ['TIP', 'SCHP', 'VTIP'],
            commodities: ['GDX', 'SLV', 'UNG'],
            equities: ['IWF', 'QQQ', 'VUG'],
            realEstates: ['REET', 'RTL', 'PSR'],
        },
    },
    aggressive: {
        bonds: 10,
        commodities: 10,
        equities: 60,
        realEstate: 20,

        dividend: {
            bonds: ['HYD', 'JNK', 'HYG'],
            commodities: ['XOP', 'MOO', 'VEGI'],
            equities: ['DIV', 'SPHD', 'DHS'],
            realEstates: ['SRET', 'KBWY', 'MORT'],
        },
        nonDividend: {
            bonds: ['HYEM', 'EBND', 'EMHY'],
            commodities: ['FTGC', 'DBE', 'IXC'],
            equities: ['ARKK', 'VGT', 'EEM'],
            realEstates: ['URE', 'DRN', 'EFAS'],
        },
    },
}

const data: {
    [key: string]: {
        covarianceMatrix: number[][]
        weights: number[]
    }
} = {
    'BND-AGG-SCHZ': {
        covarianceMatrix: [[2.8021442391614943e-05, 2.704810326429809e-05, 2.6556495205393386e-05], [2.704810326429809e-05, 3.4209325446018066e-05, 2.882229119370737e-05], [2.6556495205393386e-05, 2.882229119370737e-05, 3.063197947699457e-05]],
        weights: [
            0.6666666666666666,
            0,
            0.3333333333333333
        ],
    },
    'GLD-IAU-DBC': {
        covarianceMatrix: [[0.00018826119339655661, 3.811435288994151e-05, 3.802224254182003e-05], [3.811435288994151e-05, 0.00015193486068588416, 0.00015014791396312198], [3.802224254182003e-05, 0.00015014791396312198, 0.00014943153546955525]],
        weights: [
            0.4290514075548323,
            0.23761525911183434,
            0.3333333333333333
        ],
    },
    'VIG-DVY-SCHD': {
        covarianceMatrix: [[0.0006254202758035096, 0.0005267752559930512, 0.00046922845061966336], [0.0005267752559930512, 0.000472258006251821, 0.00042059176722291297], [0.00046922845061966336, 0.00042059176722291297, 0.0004075409340526457]],
        weights: [0, 0, 1],
    },
    'VNQ-SCHH-IYR': {
        covarianceMatrix: [[0.0006734366689289175, 0.000700129465976916, 0.000687689994207295], [0.000700129465976916, 0.0007471694058160706, 0.0007180836046323654], [0.000687689994207295, 0.0007180836046323654, 0.0007053774381828728]],
        weights: [1, 0, 0],
    },
    'BIL-SHV-VGSH': {
        covarianceMatrix: [[1.2945211125555365e-08, 6.369725445747937e-09, 2.04523906333606e-08], [6.369725445747937e-09, 3.1321821780331584e-08, 6.703725881242455e-08], [2.04523906333606e-08, 6.703725881242455e-08, 6.273191453961187e-07]],
        weights: [
            0.334,
            0.333,
            0.333
        ],
    },
    'USMV-SPLV-LGLV': {
        covarianceMatrix: [[0.000506195163922242, 0.00047059693474015723, 0.00042912692564406823], [0.00047059693474015723, 0.0004712372530504482, 0.0004128411856356871], [0.00042912692564406823, 0.0004128411856356871, 0.0003780984328559378]],
        weights: [0, 0, 1],
    },
    'SIVR-GCC-USO': {
        covarianceMatrix: [[0.0001303079494898106, 0.00016912933378021114, 0.0003101959365848481], [0.00016912933378021114, 0.000754887795847152, 0.00023821629567881577], [0.0003101959365848481, 0.00023821629567881577, 0.001987431671487836]],
        weights: [1, 0, 0],
    },
    'INDS-NURE-SRVR': {
        covarianceMatrix: [[0.0007238253370190892, 0.0006570114063745208, 0.0005197410814642312], [0.0006570114063745208, 0.000794967746232118, 0.00047216524391963485], [0.0005197410814642312, 0.00047216524391963485, 0.0005132715494594348]],
        weights: [
            0,
            0.11295770987902455,
            0.8870422901209755
        ],
    },
    'VCIT-LQD-SPIB': {
        covarianceMatrix: [[0.00011479677555030033, 5.925693818099528e-05, 7.152123145970182e-05], [5.925693818099528e-05, 3.530391582418858e-05, 3.898117194922435e-05], [7.152123145970182e-05, 3.898117194922435e-05, 5.005092260543564e-05]],
        weights: [0, 1, 0],
    },
    'DBA-GSG-XME': {
        covarianceMatrix: [[8.185638250948765e-05, 9.238744397901196e-05, 0.00010972642314493611], [9.238744397901196e-05, 0.00041686429392402815, 0.00034285898914230634], [0.00010972642314493611, 0.00034285898914230634, 0.0009862448031762734]],
        weights: [1, 0, 0],
    },
    'DGRO-VYM-SPYD': {
        covarianceMatrix: [[0.0005051434647356188, 0.0006003924143632021, 0.00048300235612997307], [0.0006003924143632021, 0.0008023934156354643, 0.0005831061018235558], [0.00048300235612997307, 0.0005831061018235558, 0.00046893662667913327]],
        weights: [0, 0, 1],
    },
    'ICF-RWR-JRI': {
        covarianceMatrix: [[0.0006630816222025669, 0.0005801676751734645, 0.0007155126356298329], [0.0005801676751734645, 0.0009977988916995563, 0.000679963041862704], [0.0007155126356298329, 0.000679963041862704, 0.0008100062885100007]],
        weights: [
            0.8343527156666655,
            0.16564728433333445,
            0
        ],
    },
    'TIP-SCHP-VTIP': {
        covarianceMatrix: [[2.7367995477667025e-05, 2.8218999555730696e-05, 1.1307466890386831e-05], [2.8218999555730696e-05, 3.091449972533111e-05, 1.2233519593317788e-05], [1.1307466890386831e-05, 1.2233519593317788e-05, 1.0643781830601112e-05]],
        weights: [0, 0, 1],
    },
    'GDX-SLV-UNG': {
        covarianceMatrix: [[0.0014249107777960547, 0.0005403855782054381, -1.2687264411723579e-05], [0.0005403855782054381, 0.0007523192187711147, 2.350234941963514e-06], [-1.2687264411723579e-05, 2.350234941963514e-06, 0.0013074550277267683]],
        weights: [
            0.12994386896190452,
            0.517303983176012,
            0.35275214786208337
        ],
    },
    'IWF-QQQ-VUG': {
        covarianceMatrix: [[0.0004936938523333636, 0.0004942096570681571, 0.000494813384582928], [0.0004942096570681571, 0.0005090015872667529, 0.000496673087464251], [0.000494813384582928, 0.000496673087464251, 0.0004979687241899793]],
        weights: [1, 0, 0],
    },
    'REET-RTL-PSR': {
        covarianceMatrix: [[2.7367995477667025e-05, 2.8218999555730696e-05, 1.1307466890386831e-05], [2.8218999555730696e-05, 3.091449972533111e-05, 1.2233519593317788e-05], [1.1307466890386831e-05, 1.2233519593317788e-05, 1.0643781830601112e-05]],
        weights: [0, 0, 1],
    },
    'HYD-JNK-HYG': {
        covarianceMatrix: [[0.0005257891903782911, 0.0001554094652598978, 0.00015268484947683113], [0.0001554094652598978, 0.0001209488456756162, 0.00012060523306162996], [0.00015268484947683113, 0.00012060523306162996, 0.00012139636131617567]],
        weights: [
            0,
            0.334,
            0.666
        ],
    },
    'XOP-MOO-VEGI': {
        covarianceMatrix: [[0.00043990993348209397, 0.0004434474297407251, 0.0007070959322638943], [0.0004434474297407251, 0.00046574757657144773, 0.0007425018449714341], [0.0007070959322638943, 0.0007425018449714341, 0.0024181380358093457]],
        weights: [1, 0, 0],
    },
    'DIV-SPHD-DHS': {
        covarianceMatrix: [[0.0004706502840184097, 0.0005296060565383664, 0.0005365594147393309], [0.0005296060565383664, 0.0007677771555772566, 0.000614034925389487], [0.0005365594147393309, 0.000614034925389487, 0.0006369062165535565]],
        weights: [1, 0, 0],
    },
    'SRET-KBWY-MORT': {
        covarianceMatrix: [[0.001512816852221872, 0.0012700883758581343, 0.00135374287681025], [0.0012700883758581343, 0.001938826662287365, 0.0017084146047047664], [0.00135374287681025, 0.0017084146047047664, 0.0016692099991782046]],
        weights: [
            0.7321581617681987,
            0.26338272970253207,
            0.004459108529269203
        ],
    },
    'HYEM-EBND-EMHY': {
        covarianceMatrix: [[6.289814542799356e-05, 9.736905183258436e-05, 7.052783226431036e-05], [9.736905183258436e-05, 0.00023277228220158704, 0.00014875885716330163], [7.052783226431036e-05, 0.00014875885716330163, 0.0001931089656414803]],
        weights: [1, 0, 0],
    },
    'FTGC-DBE-IXC': {
        covarianceMatrix: [[0.0005928674611315562, 0.00021290407841008846, 0.0005680544282978702], [0.00021290407841008846, 0.000127735148873121, 0.0002642391482370949], [0.0005680544282978702, 0.0002642391482370949, 0.0012271810756716251]],
        weights: [0, 1, 0],
    },
    'ARKK-VGT-EEM': {
        covarianceMatrix: [[0.0009511296263370434, 0.0005109500428672145, 0.0006501519528897068], [0.0005109500428672145, 0.0004610966207258469, 0.0004499090758043324], [0.0006501519528897068, 0.0004499090758043324, 0.0006229016396420028]],
        weights: [
            0,
            0.9392575832597532,
            0.060742416740246774
        ],
    },
    'URE-DRN-EFAS': {
        covarianceMatrix: [[0.005565489244706177, 0.0014070660935081368, 0.003771311910171074], [0.0014070660935081368, 0.000543242669519621, 0.0010048626760375333], [0.003771311910171074, 0.0010048626760375333, 0.0027072227549637187]],
        weights: [0, 1, 0],
    },
}

const returnsInThreeYears: {
    [key: string]: number
} = {
    "AGG": -0.09610986259953458,
    "ARKK": -0.5729994505919698,
    "BIL": 0.06314228249958465,
    "BND": -0.09784930883761478,
    "DBA": 0.35282410833060407,
    "DBC": 0.5911538883638734,
    "DBE": 0.876017935105929,
    "DGRO": 0.3067557345281562,
    "DHS": 0.34302328255140724,
    "DIV": 0.22753923222818817,
    "DRN": 0.029832126772861844,
    "DVY": 0.37595480040290985,
    "EBND": -0.1334998134889368,
    "EEM": -0.17128387509959164,
    "EFAS": 0.18905255505952367,
    "EMHY": -0.05427800083770018,
    "FTGC": 0.4203148278893545,
    "GCC": 0.23779529206115346,
    "GDX": -0.15312516342981008,
    "GLD": 0.048483498322353435,
    "GSG": 0.6388888759031273,
    "HYD": -0.05690555259323138,
    "HYEM": -0.07046641313688018,
    "HYG": 0.032334128718540134,
    "IAU": 0.052021573707665913,
    "ICF": 0.21679704835483116,
    "INDS": 0.26097270080397084,
    "IWF": 0.3029155144757294,
    "IXC": 1.1656917751489164,
    "IYR": 0.1970366872868472,
    "JNK": 0.029153694560403398,
    "JRI": 0.1467946232358326,
    "KBWY": 0.22279382382400215,
    "LGLV": 0.30385924168696365,
    "LQD": -0.1140741496666543,
    "MOO": 0.04244079267162104,
    "MORT": 0.0011096178040228555,
    "NURE": 0.28594865275555015,
    "PSR": 0.17654179192603436,
    "QQQ": 0.34942135132745733,
    "REET": 0.14033253500951792,
    "RTL": 0.34624720013643234,
    "RWR": 0.2592263388137257,
    "SCHD": 0.33247905276595535,
    "SCHH": 0.21683390468953756,
    "SCHP": -0.03368816245540962,
    "SCHZ": -0.09786018273621666,
    "SHV": 0.059308081709764426,
    "SIVR": -0.1365187814523552,
    "SLV": -0.14082838820916965,
    "SPHD": 0.28805870297519487,
    "SPIB": -0.04181146257211743,
    "SPLV": 0.1990912083963805,
    "SPYD": 0.37226559276258264,
    "SRET": 0.04256666637427542,
    "SRVR": -0.09362719308838718,
    "TIP": -0.038592090742786356,
    "UNG": -0.4634920344981851,
    "URE": 0.12495175463287156,
    "USMV": 0.22471489040305914,
    "USO": 1.0583693430297485,
    "VCIT": -0.0779461232903712,
    "VEGI": 0.18235976890595018,
    "VGSH": -0.0036392664264048857,
    "VGT": 0.423740061702816,
    "VIG": 0.29581928074602004,
    "VNQ": 0.19822106080445634,
    "VTIP": 0.06968109795901567,
    "VUG": 0.268272155203237,
    "VYM": 0.3555519366089748,
    "XME": 0.8432657753493147,
    "XOP": 1.4876025106465187,
}


export default function startModeling(investmentAmount:number, riskTolerance:number, investmentHorizon:number, preferedEtfs:{equities:boolean, bonds:boolean, realEstate:boolean, commodities:boolean}) {
    let risk;
    if (riskTolerance == 1) {
        risk = model.conservative
    } else if (riskTolerance == 2) {
        risk = model.moderate
    } else {
        risk = model.aggressive
    }

    let horizon;
    if (investmentHorizon == 1) {
        horizon = risk.nonDividend
    } else {
        horizon = risk.dividend
    }

    let bondPercentage = risk.bonds
    let commodityPercentage = risk.commodities
    let equityPercentage = risk.equities
    let realEstatePercentage = risk.realEstate

    let bondAmount = 0
    let commodityAmount = 0
    let equityAmount = 0
    let realEstateAmount = 0

    let bonds:string[] = [];
    let commodities:string[] = [];
    let equities:string[] = [];
    let realEstates:string[] = [];

    let numberOfEtfClassesAvailable = 4
    let totalPercentageForDistribution = 0

    if (!preferedEtfs.equities) {
        numberOfEtfClassesAvailable--
        totalPercentageForDistribution += risk.equities
        equityPercentage = 0
    }
    if (!preferedEtfs.bonds) {
        numberOfEtfClassesAvailable--
        totalPercentageForDistribution += risk.bonds
        bondPercentage = 0
    }   
    if (!preferedEtfs.realEstate) {
        numberOfEtfClassesAvailable--
        totalPercentageForDistribution += risk.realEstate
        realEstatePercentage = 0
    }   
    if (!preferedEtfs.commodities) {
        numberOfEtfClassesAvailable--
        totalPercentageForDistribution += risk.commodities
        commodityPercentage = 0
    }

    let distributionPercentage = 0
    if (totalPercentageForDistribution != 0) {
        distributionPercentage = +(totalPercentageForDistribution / numberOfEtfClassesAvailable).toFixed(2)
    }

    if (equityPercentage != 0) {
        equityPercentage += distributionPercentage
    }
    if (bondPercentage != 0) {
        bondPercentage += distributionPercentage
    }
    if (realEstatePercentage != 0) {
        realEstatePercentage += distributionPercentage
    }
    if (commodityPercentage != 0) {
        commodityPercentage += distributionPercentage
    }

    bondPercentage = +bondPercentage.toFixed(2)
    commodityPercentage = +commodityPercentage.toFixed(2)
    equityPercentage = +equityPercentage.toFixed(2)
    realEstatePercentage = +realEstatePercentage.toFixed(2)

    if (bondPercentage + commodityPercentage + equityPercentage + realEstatePercentage > 100) {
        if (equityPercentage != 0) {
            equityPercentage -= bondPercentage + commodityPercentage + equityPercentage + realEstatePercentage - 100
        } else if (bondPercentage != 0) {
            bondPercentage -= bondPercentage + commodityPercentage + equityPercentage + realEstatePercentage - 100
        } else if (realEstatePercentage != 0) {
            realEstatePercentage -= bondPercentage + commodityPercentage + equityPercentage + realEstatePercentage - 100
        } else if (commodityPercentage != 0) {
            commodityPercentage -= bondPercentage + commodityPercentage + equityPercentage + realEstatePercentage - 100
        }
    }

    if (equityPercentage != 0) {
        equityAmount = +(investmentAmount * equityPercentage / 100).toFixed(2)
        equities = horizon.equities
    }
    if (bondPercentage != 0) {
        bondAmount = +(investmentAmount * bondPercentage / 100).toFixed(2)
        bonds = horizon.bonds
    }
    if (realEstatePercentage != 0) {
        realEstateAmount = +(investmentAmount * realEstatePercentage / 100).toFixed(2)
        realEstates = horizon.realEstates
    }
    if (commodityPercentage != 0) {
        commodityAmount = +(investmentAmount * commodityPercentage / 100).toFixed(2)
        commodities = horizon.commodities
    }

    if (bondAmount + commodityAmount + equityAmount + realEstateAmount > investmentAmount) {
        if (equityAmount != 0) {
            equityAmount -= bondAmount + commodityAmount + equityAmount + realEstateAmount - investmentAmount
        } else if (bondAmount != 0) {
            bondAmount -= bondAmount + commodityAmount + equityAmount + realEstateAmount - investmentAmount
        } else if (realEstateAmount != 0) {
            realEstateAmount -= bondAmount + commodityAmount + equityAmount + realEstateAmount - investmentAmount
        } else if (commodityAmount != 0) {
            commodityAmount -= bondAmount + commodityAmount + equityAmount + realEstateAmount - investmentAmount
        }
    }

    let bondAmountsInDetail:number[] = [];
    let commodityAmountsInDetail:number[] = [];
    let equityAmountsInDetail:number[] = [];
    let realEstateAmountsInDetail:number[] = [];

    let bondReturns:number[] = [];
    let commodityReturns:number[] = [];
    let equityReturns:number[] = [];
    let realEstateReturns:number[] = [];

    let totalReturn = 0;

    if (bonds.length != 0) {
        let weights = data[bonds.join('-')].weights
        bondAmountsInDetail = bonds.map((v, i) => {
            if (weights[i] != 0) {
                return +(bondAmount * weights[i]).toFixed(2)
            }
            return 0
        })

        // Fix round numbers.
        const sum = bondAmountsInDetail.reduce((partialSum, a) => partialSum + a, 0);
        if (sum > bondAmount) {
            bondAmountsInDetail[0] = bondAmountsInDetail[0] - (sum - bondAmount)
        }

        bondReturns = bonds.map((v, i) => {
            let r = +(returnsInThreeYears[v] * 100).toFixed(2)
            if (weights[i] != 0) {
                totalReturn += +(bondAmountsInDetail[i] * r / 100).toFixed(2)
            }
            return r 
        })
    }
    if (commodities.length != 0) {
        let weights = data[commodities.join('-')].weights
        commodityAmountsInDetail = commodities.map((v, i) => {
            if (weights[i] != 0) {
                return +(commodityAmount * weights[i]).toFixed(2)
            }
            return 0
        })

        // Fix round numbers.
        const sum = commodityAmountsInDetail.reduce((partialSum, a) => partialSum + a, 0);
        if (sum > commodityAmount) {
            commodityAmountsInDetail[0] = commodityAmountsInDetail[0] - (sum - commodityAmount)
        }

        commodityReturns = commodities.map((v, i) => {
            let r = +(returnsInThreeYears[v] * 100).toFixed(2)
            if (weights[i] != 0) {
                totalReturn += +(commodityAmountsInDetail[i] * r / 100).toFixed(2)
            }
            return r 
        })
    }
    if (equities.length != 0) {
        let weights = data[equities.join('-')].weights
        equityAmountsInDetail = equities.map((v, i) => {
            if (weights[i] != 0) {
                return +(equityAmount * weights[i]).toFixed(2)
            }
            return 0
        })

        // Fix round numbers.
        const sum = equityAmountsInDetail.reduce((partialSum, a) => partialSum + a, 0);
        if (sum > equityAmount) {
            equityAmountsInDetail[0] = equityAmountsInDetail[0] - (sum - equityAmount)
        }

        equityReturns = equities.map((v, i) => {
            let r = +(returnsInThreeYears[v] * 100).toFixed(2)
            if (weights[i] != 0) {
                totalReturn += +(equityAmountsInDetail[i] * r / 100).toFixed(2)
            }
            return r 
        })
    }
    if (realEstates.length != 0) {
        let weights = data[realEstates.join('-')].weights
        realEstateAmountsInDetail = realEstates.map((v, i) => {
            if (weights[i] != 0) {
                return +(realEstateAmount * weights[i]).toFixed(2)
            }
            return 0
        })

        // Fix round numbers.
        const sum = realEstateAmountsInDetail.reduce((partialSum, a) => partialSum + a, 0);
        if (sum > realEstateAmount) {
            realEstateAmountsInDetail[0] = realEstateAmountsInDetail[0] - (sum - realEstateAmount)
        }

        realEstateReturns = realEstates.map((v, i) => {
            let r = +(returnsInThreeYears[v] * 100).toFixed(2)
            if (weights[i] != 0) {
                totalReturn += +(realEstateAmountsInDetail[i] * r / 100).toFixed(2)
            }
            return r 
        })
    }

    console.log(totalReturn)


    return {
        bondPercentage,
        commodityPercentage,
        equityPercentage,
        realEstatePercentage,

        bondAmount: +bondAmount.toFixed(2),
        commodityAmount: +commodityAmount.toFixed(2),
        equityAmount: +equityAmount.toFixed(2),
        realEstateAmount: +realEstateAmount.toFixed(2),

        bonds,
        commodities,
        equities,
        realEstates,

        bondAmountsInDetail,
        commodityAmountsInDetail,
        equityAmountsInDetail,
        realEstateAmountsInDetail,

        bondReturns,
        commodityReturns,
        equityReturns,
        realEstateReturns,

        totalReturn: +(totalReturn).toFixed(2),
    }
}
