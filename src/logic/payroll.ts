type PayrollInputs = {
  brutto: number;
};

type PayrollOutputs = {
  employee: {
    emerytalna: number;
    rentowa: number;
    chorobowa: number;
    zdrowotna: number;
    dochodowy: number;
  };

  employer: {
    emerytalna: number;
    rentowa: number;
    wypadkowa: number;
    fp_fs: number;
    fgsp: number;
  };

  netto: number;
};

function contribution(base: number, basisPoints: number) {
  return Math.round((base * basisPoints) / 10_000);
}

export function calcPayroll({ brutto }: PayrollInputs): PayrollOutputs {
  const emerytalna = contribution(brutto, 976);
  const rentowa = contribution(brutto, 150);
  const chorobowa = contribution(brutto, 245);
  const healthBase = brutto - emerytalna - rentowa - chorobowa;
  const zdrowotna = contribution(healthBase, 900);

  const taxablePLN = Math.round((healthBase - 250_00) / 100);
  const dochodowy =
    Math.max(0, Math.round((taxablePLN * 12 - 300_00) / 100)) * 100;

  return {
    employee: { emerytalna, rentowa, chorobowa, zdrowotna, dochodowy },
    employer: {
      emerytalna,
      rentowa: contribution(brutto, 650),
      wypadkowa: contribution(brutto, 167),
      fp_fs: contribution(brutto, 245),
      fgsp: contribution(brutto, 10),
    },
    netto: healthBase - zdrowotna - dochodowy,
  };
}
