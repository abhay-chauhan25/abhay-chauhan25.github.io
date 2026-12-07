// One floor, one sign: each project keeps the same floor and the same sign wherever it appears.
export interface Floor {
  floor: string;
  /** sign material and typeface */
  plate: string;
  /** average glyph width of that typeface in em, used to fit the name to the sign */
  cw: number;
  /** how the name is written on the sign */
  label?: string;
}

export const floors: Record<string, Floor> = {
  omnis: { floor: '6F', plate: 'plate--panel face-gothic', cw: 0.86 },
  voyagerai: { floor: '5F', plate: 'plate--violet face-script', cw: 0.4 },
  'cloudsoc-ai': { floor: '4F', plate: 'plate--panel face-league', cw: 0.38 },
  'fusion-in-motion': { floor: '3F', plate: 'plate--panel plate--inkred face-league', cw: 0.38 },
  'sense-hub-firmware': { floor: '2F', plate: 'plate--tube face-cond', cw: 0.52 },
  'rif-robotics': { floor: '1F', plate: 'plate--red face-gothic', cw: 0.86 },
  'family-cookbook': { floor: 'B1', plate: 'plate--lantern face-cond', cw: 0.52 },
  'smart-glasses': { floor: 'B2', plate: 'plate--blue face-cond', cw: 0.52 },
};

/** green while it runs, amber while it is still being built */
export const lamp = (status: string) => (/^in progress/i.test(status) ? 'lamp--amber' : 'lamp--green');
