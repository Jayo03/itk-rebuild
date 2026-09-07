export type CaseStudy={slug:string;client:string;category:string;title:string;description:string;image:string;stats?:{value:string;label:string}[]};
const img="/assets/img/";
export const caseStudies:CaseStudy[]=[
 {slug:"artery-chain",client:"Artery Chain",category:"Brand & Growth",title:"Building a brand people want to join.",description:"Positioning, creative and growth for a Web3 ecosystem.",image:img+"079513013d126c32.webp",stats:[{value:"30+",label:"campaigns"}]},
 {slug:"bearish",client:"Bearish",category:"Marketing",title:"Turning attention into momentum.",description:"A growth system built for an always-moving market.",image:img+"3ec558eea923ac69.webp",stats:[{value:"300k+",label:"reach"}]},
 {slug:"confiction-labs",client:"Confiction Labs",category:"Strategy & Growth",title:"Making a complex product easy to believe in.",description:"Narrative, community and go-to-market strategy.",image:img+"89d1ad60e94c0848.webp"},
 {slug:"kabu-friends",client:"Kabu Friends",category:"NFT & Community",title:"From collection to community.",description:"Creative direction and community growth for a new Web3 brand.",image:img+"d0c217c7ee9f2531.webp"},
 {slug:"scallop-e-money",client:"Scallop e-Money",category:"Growth",title:"Making financial infrastructure feel human.",description:"Brand and growth support across the Web3 ecosystem.",image:img+"41caf27047835eb1.webp"},
 {slug:"solanafunded",client:"SolanaFunded",category:"Social & Community",title:"12.2M impressions. 2.4M Discord messages.",description:"Authentic engagement rather than vanity metrics.",image:img+"f17a22f1895ee942.webp",stats:[{value:"12.2M",label:"Twitter impressions"},{value:"2.4M",label:"Discord messages"},{value:"500+",label:"active ambassadors"}]},
 {slug:"sugartown",client:"Sugartown",category:"Web3 Growth",title:"Growing a world people want to enter.",description:"Strategy, storytelling and community activation.",image:img+"4770f4ed8621d21d.webp"},
 {slug:"treehouse-finance",client:"Treehouse Finance",category:"Marketing",title:"Connecting product, narrative and community.",description:"An embedded team built around sustainable growth.",image:img+"15f618d04a8a6a06.webp"}
];
