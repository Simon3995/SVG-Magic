const SYMBOLS: Record<string, string> = {
	// basic mana
	w: '\u{1fc00}', // white mana
	u: '\u{1fc01}', // blue mana
	b: '\u{1fc02}', // black mana
	r: '\u{1fc03}', // red mana
	g: '\u{1fc04}', // green mana
	c: '\u{1fc05}', // colorless mana

	// generic mana
	'0': '\u{1fc06}',
	'1': '\u{1fc07}',
	'2': '\u{1fc08}',
	'3': '\u{1fc09}',
	'4': '\u{1fc0a}',
	'5': '\u{1fc0b}',
	'6': '\u{1fc0c}',
	'7': '\u{1fc0d}',
	'8': '\u{1fc0e}',
	'9': '\u{1fc0f}',
	'10': '\u{1fc10}',
	'11': '\u{1fc11}',
	'12': '\u{1fc12}',
	'13': '\u{1fc13}',
	'14': '\u{1fc14}',
	'15': '\u{1fc15}',
	'16': '\u{1fc16}',
	'17': '\u{1fc17}',
	'18': '\u{1fc18}',
	'19': '\u{1fc19}',
	'20': '\u{1fc1a}',

	// variable mana
	x: '\u{1fc1b}',
	y: '\u{1fc1c}',
	z: '\u{1fc1d}',

	// two-color hybrid mana (both orders)
	wu: '\u{1fc1e}',
	uw: '\u{1fc1e}',
	ub: '\u{1fc1f}',
	bu: '\u{1fc1f}',
	br: '\u{1fc20}',
	rb: '\u{1fc20}',
	rg: '\u{1fc21}',
	gr: '\u{1fc21}',
	gw: '\u{1fc22}',
	wg: '\u{1fc22}',
	wb: '\u{1fc23}',
	bw: '\u{1fc23}',
	ur: '\u{1fc24}',
	ru: '\u{1fc24}',
	bg: '\u{1fc25}',
	gb: '\u{1fc25}',
	rw: '\u{1fc26}',
	wr: '\u{1fc26}',
	gu: '\u{1fc27}',
	ug: '\u{1fc27}',

	// colorless hybrid mana (both orders)
	cw: '\u{1fc28}',
	wc: '\u{1fc28}',
	cu: '\u{1fc29}',
	uc: '\u{1fc29}',
	cb: '\u{1fc2a}',
	bc: '\u{1fc2a}',
	cr: '\u{1fc2b}',
	rc: '\u{1fc2b}',
	cg: '\u{1fc2c}',
	gc: '\u{1fc2c}',

	// two generic / one colored
	'2w': '\u{1fc2d}',
	'2u': '\u{1fc2e}',
	'2b': '\u{1fc2f}',
	'2r': '\u{1fc30}',
	'2g': '\u{1fc31}',

	// phyrexian mana
	pw: '\u{1fc32}',
	pu: '\u{1fc33}',
	pb: '\u{1fc34}',
	pr: '\u{1fc35}',
	pg: '\u{1fc36}',
	pc: '\u{1fc37}',

	// phyrexian two-color hybrid (both orders)
	pwu: '\u{1fc38}',
	puw: '\u{1fc38}',
	pub: '\u{1fc39}',
	pbu: '\u{1fc39}',
	pbr: '\u{1fc3a}',
	prb: '\u{1fc3a}',
	prg: '\u{1fc3b}',
	pgr: '\u{1fc3b}',
	pgw: '\u{1fc3c}',
	pwg: '\u{1fc3c}',
	pwb: '\u{1fc3d}',
	pbw: '\u{1fc3d}',
	pur: '\u{1fc3e}',
	pru: '\u{1fc3e}',
	pbg: '\u{1fc3f}',
	pgb: '\u{1fc3f}',
	prw: '\u{1fc40}',
	pwr: '\u{1fc40}',
	pgu: '\u{1fc41}',
	pug: '\u{1fc41}',

	// misc
	s: '\u{1fc42}', // snow mana
	t: '\u{1fc43}', // tap
	ut: '\u{1fc44}', // untap
};

export function sym(name: string): string {
	return SYMBOLS[name.toLowerCase()] ?? '';
}
