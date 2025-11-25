import { db } from './index'
import { categories, medicines, shelterMedicines, shelters } from './schema'

async function seed() {
  console.log('🌱 Seeding database...')

  // Clear existing data
  await db.delete(shelterMedicines)
  await db.delete(medicines)
  await db.delete(shelters)
  await db.delete(categories)

  // Create categories
  const [
    analgesico,
    antibiotico,
    antiInflamatorio,
    antiHistaminico,
    cardiovascular,
  ] = await db
    .insert(categories)
    .values([
      { name: 'Analgésico', description: 'Medicamentos para alívio da dor' },
      {
        name: 'Antibiótico',
        description: 'Medicamentos para infecções bacterianas',
      },
      {
        name: 'Anti-inflamatório',
        description: 'Medicamentos para inflamações',
      },
      { name: 'Anti-histamínico', description: 'Medicamentos para alergias' },
      {
        name: 'Cardiovascular',
        description: 'Medicamentos para o coração e circulação',
      },
    ])
    .returning()

  console.log('✅ Categories created')

  // Create shelters (RS, SP, SC)
  const [
    // Rio Grande do Sul
    abrigoCentralRS,
    abrigoNorteRS,
    abrigoSulRS,
    abrigoCanoas,
    // São Paulo
    abrigoCentroSP,
    abrigoLesteSP,
    abrigoSulSP,
    // Santa Catarina
    abrigoFloripa,
    abrigoJoinville,
    abrigoBlumenau,
  ] = await db
    .insert(shelters)
    .values([
      // Rio Grande do Sul
      {
        name: 'Abrigo Central Porto Alegre',
        address: 'Av. Borges de Medeiros, 1501 - Centro, Porto Alegre - RS',
        latitude: '-30.0346',
        longitude: '-51.2177',
        capacity: 200,
        phone: '(51) 3222-1234',
        isActive: true,
      },
      {
        name: 'Abrigo Zona Norte POA',
        address: 'Av. Assis Brasil, 5000 - Sarandi, Porto Alegre - RS',
        latitude: '-29.9865',
        longitude: '-51.1503',
        capacity: 150,
        phone: '(51) 3333-5678',
        isActive: true,
      },
      {
        name: 'Abrigo Zona Sul POA',
        address: 'Av. Cavalhada, 3000 - Cavalhada, Porto Alegre - RS',
        latitude: '-30.1128',
        longitude: '-51.2206',
        capacity: 100,
        phone: '(51) 3244-9012',
        isActive: true,
      },
      {
        name: 'Abrigo Canoas',
        address: 'Rua Victor Barreto, 2288 - Centro, Canoas - RS',
        latitude: '-29.9178',
        longitude: '-51.1839',
        capacity: 180,
        phone: '(51) 3472-3456',
        isActive: true,
      },
      // São Paulo Capital
      {
        name: 'Abrigo Centro SP',
        address: 'Praça da Sé, s/n - Centro, São Paulo - SP',
        latitude: '-23.5505',
        longitude: '-46.6333',
        capacity: 250,
        phone: '(11) 3333-1234',
        isActive: true,
      },
      {
        name: 'Abrigo Zona Leste SP',
        address: 'Av. Aricanduva, 5555 - Aricanduva, São Paulo - SP',
        latitude: '-23.5612',
        longitude: '-46.5085',
        capacity: 180,
        phone: '(11) 2222-5678',
        isActive: true,
      },
      {
        name: 'Abrigo Zona Sul SP',
        address: 'Av. Interlagos, 800 - Interlagos, São Paulo - SP',
        latitude: '-23.6815',
        longitude: '-46.6750',
        capacity: 200,
        phone: '(11) 5555-9012',
        isActive: true,
      },
      // Santa Catarina
      {
        name: 'Abrigo Central Florianópolis',
        address: 'Rua Felipe Schmidt, 515 - Centro, Florianópolis - SC',
        latitude: '-27.5954',
        longitude: '-48.5480',
        capacity: 150,
        phone: '(48) 3222-1234',
        isActive: true,
      },
      {
        name: 'Abrigo Joinville',
        address: 'Rua do Príncipe, 330 - Centro, Joinville - SC',
        latitude: '-26.3045',
        longitude: '-48.8487',
        capacity: 180,
        phone: '(47) 3433-5678',
        isActive: true,
      },
      {
        name: 'Abrigo Blumenau',
        address: 'Rua XV de Novembro, 1500 - Centro, Blumenau - SC',
        latitude: '-26.9194',
        longitude: '-49.0661',
        capacity: 160,
        phone: '(47) 3322-9012',
        isActive: true,
      },
    ])
    .returning()

  console.log('✅ Shelters created')

  // Create medicines
  const [
    dipirona,
    paracetamol,
    ibuprofeno,
    amoxicilina,
    azitromicina,
    loratadina,
    omeprazol,
    captopril,
    metformina,
    dexametasona,
  ] = await db
    .insert(medicines)
    .values([
      {
        name: 'Dipirona 500mg',
        description: 'Analgésico e antitérmico',
        categoryId: analgesico?.id,
        requiresPrescription: false,
      },
      {
        name: 'Paracetamol 750mg',
        description: 'Analgésico e antitérmico',
        categoryId: analgesico?.id,
        requiresPrescription: false,
      },
      {
        name: 'Ibuprofeno 600mg',
        description: 'Anti-inflamatório não esteroidal',
        categoryId: antiInflamatorio?.id,
        requiresPrescription: false,
      },
      {
        name: 'Amoxicilina 500mg',
        description: 'Antibiótico de amplo espectro',
        categoryId: antibiotico?.id,
        requiresPrescription: true,
      },
      {
        name: 'Azitromicina 500mg',
        description: 'Antibiótico macrolídeo',
        categoryId: antibiotico?.id,
        requiresPrescription: true,
      },
      {
        name: 'Loratadina 10mg',
        description: 'Anti-histamínico para alergias',
        categoryId: antiHistaminico?.id,
        requiresPrescription: false,
      },
      {
        name: 'Omeprazol 20mg',
        description: 'Protetor gástrico',
        categoryId: analgesico?.id,
        requiresPrescription: false,
      },
      {
        name: 'Captopril 25mg',
        description: 'Anti-hipertensivo',
        categoryId: cardiovascular?.id,
        requiresPrescription: true,
      },
      {
        name: 'Metformina 850mg',
        description: 'Antidiabético oral',
        categoryId: cardiovascular?.id,
        requiresPrescription: true,
      },
      {
        name: 'Dexametasona 4mg',
        description: 'Corticosteroide anti-inflamatório',
        categoryId: antiInflamatorio?.id,
        requiresPrescription: true,
      },
    ])
    .returning()

  console.log('✅ Medicines created')

  // Helper function to generate stock for a shelter
  const generateStock = (
    shelterId: string,
    lotPrefix: string,
    baseQuantity: number,
  ) => [
    {
      shelterId,
      medicineId: dipirona?.id,
      quantity: baseQuantity + 20,
      lotNumber: `${lotPrefix}001`,
      expiryDate: '2025-12-31',
    },
    {
      shelterId,
      medicineId: paracetamol?.id,
      quantity: baseQuantity + 10,
      lotNumber: `${lotPrefix}002`,
      expiryDate: '2025-10-15',
    },
    {
      shelterId,
      medicineId: ibuprofeno?.id,
      quantity: baseQuantity - 10,
      lotNumber: `${lotPrefix}003`,
      expiryDate: '2026-01-20',
    },
    {
      shelterId,
      medicineId: amoxicilina?.id,
      quantity: Math.max(20, baseQuantity - 30),
      lotNumber: `${lotPrefix}004`,
      expiryDate: '2025-08-30',
    },
    {
      shelterId,
      medicineId: azitromicina?.id,
      quantity: Math.max(15, baseQuantity - 40),
      lotNumber: `${lotPrefix}005`,
      expiryDate: '2025-07-15',
    },
    {
      shelterId,
      medicineId: loratadina?.id,
      quantity: baseQuantity,
      lotNumber: `${lotPrefix}006`,
      expiryDate: '2026-03-15',
    },
    {
      shelterId,
      medicineId: omeprazol?.id,
      quantity: baseQuantity - 5,
      lotNumber: `${lotPrefix}007`,
      expiryDate: '2026-04-10',
    },
    {
      shelterId,
      medicineId: captopril?.id,
      quantity: Math.max(20, baseQuantity - 25),
      lotNumber: `${lotPrefix}008`,
      expiryDate: '2026-02-28',
    },
    {
      shelterId,
      medicineId: metformina?.id,
      quantity: Math.max(15, baseQuantity - 35),
      lotNumber: `${lotPrefix}009`,
      expiryDate: '2025-08-20',
    },
    {
      shelterId,
      medicineId: dexametasona?.id,
      quantity: Math.max(10, baseQuantity - 45),
      lotNumber: `${lotPrefix}010`,
      expiryDate: '2025-11-20',
    },
  ]

  // Create stock for all shelters
  await db.insert(shelterMedicines).values([
    // Rio Grande do Sul
    ...generateStock(abrigoCentralRS?.id, 'RS1-', 80),
    ...generateStock(abrigoNorteRS?.id, 'RS2-', 60),
    ...generateStock(abrigoSulRS?.id, 'RS3-', 50),
    ...generateStock(abrigoCanoas?.id, 'RS4-', 70),
    // São Paulo
    ...generateStock(abrigoCentroSP?.id, 'SP1-', 100),
    ...generateStock(abrigoLesteSP?.id, 'SP2-', 75),
    ...generateStock(abrigoSulSP?.id, 'SP3-', 85),
    // Santa Catarina
    ...generateStock(abrigoFloripa?.id, 'SC1-', 65),
    ...generateStock(abrigoJoinville?.id, 'SC2-', 70),
    ...generateStock(abrigoBlumenau?.id, 'SC3-', 55),
  ])

  console.log('✅ Stock created')

  console.log('🎉 Database seeded successfully!')
  console.log('📊 Summary:')
  console.log('   - 5 Categories')
  console.log('   - 10 Shelters (4 RS, 3 SP, 3 SC)')
  console.log('   - 10 Medicines')
  console.log('   - 100 Stock entries')
  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err)
  process.exit(1)
})
