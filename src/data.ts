export type SKU = {
  sku: string; name: string; category: string; units: number; returned: number;
  reasons: { label: string; count: number }[]; signal: string; evidence: string;
  recommendation: string; confidence: 'High' | 'Medium' | 'Low';
}
export const initialSkus: SKU[] = [
  { sku:'TSH-104', name:'Everyday Oversized Tee', category:'Apparel', units:1240, returned:186, reasons:[{label:'Fit too large',count:82},{label:'Different from image',count:54},{label:'Fabric feel',count:28},{label:'Other',count:22}], signal:'Fit-related returns', evidence:'44% of recorded returns cite fit. The oversized fit may not be clear enough in the size guidance.', recommendation:'Review garment measurements and add model sizing context.', confidence:'High' },
  { sku:'DEN-208', name:'Relaxed Straight Denim', category:'Apparel', units:860, returned:103, reasons:[{label:'Fit too small',count:48},{label:'Colour mismatch',count:26},{label:'Other',count:29}], signal:'Size expectation mismatch', evidence:'Fit-related feedback is the largest recorded reason group. Compare variant-level sizing before changing the listing.', recommendation:'Add waist and inseam measurements with a fit note.', confidence:'Medium' },
  { sku:'SHO-311', name:'Cloudfoam Runner', category:'Footwear', units:710, returned:91, reasons:[{label:'Fit too small',count:43},{label:'Comfort',count:25},{label:'Other',count:23}], signal:'Sizing guidance gap', evidence:'47% of recorded returns cite sizing. This is a directional signal, not proof of a listing defect.', recommendation:'Clarify whether customers should size up and show foot-length guidance.', confidence:'Medium' },
  { sku:'BAG-092', name:'Daily Carry Tote', category:'Accessories', units:940, returned:47, reasons:[{label:'Different from image',count:21},{label:'Size expectation',count:14},{label:'Other',count:12}], signal:'Visual expectation gap', evidence:'Image-related feedback is the largest reason group in this sample.', recommendation:'Add an in-use scale image and dimensions near the top of the listing.', confidence:'Medium' },
  { sku:'JKT-410', name:'Lightweight Utility Jacket', category:'Apparel', units:530, returned:58, reasons:[{label:'Fit too small',count:19},{label:'Material',count:17},{label:'Other',count:22}], signal:'Mixed return reasons', evidence:'No single reason dominates. More observations may be needed before prioritising a listing change.', recommendation:'Review qualitative feedback before changing product content.', confidence:'Low' },
  { sku:'MUG-021', name:'Ceramic Travel Mug', category:'Home', units:680, returned:20, reasons:[{label:'Leakage',count:9},{label:'Capacity',count:6},{label:'Other',count:5}], signal:'Potential specification issue', evidence:'Leakage is the largest recorded reason group; investigate product quality and seal expectations before catalog edits.', recommendation:'Verify product quality reports and clarify lid/seal instructions.', confidence:'Low' }
]
export const trend = [
  {month:'Jul',rate:16.2},{month:'Aug',rate:15.4},{month:'Sep',rate:16.8},
  {month:'Oct',rate:14.9},{month:'Nov',rate:13.8},{month:'Dec',rate:14.6}
]
export const currency = (n:number) => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n)
