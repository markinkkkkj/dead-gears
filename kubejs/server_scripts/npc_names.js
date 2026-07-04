const RANKS = ['Pvt.', 'Cpl.', 'Sgt.', 'Spc.', 'Lt.', 'Cpt.']

const NAMES = [
    // Female names
    'Hilary', 'Ashley', 'Emma', 'Scarlett', 'Stephany', 'Abigail',
    'Mila', 'Madelyn', 'Melanie', 'Margaret', 'Mary', 'Melody',
    'Charlotte', 'Victoria', 'Amelia', 'Elizabeth', 'Emily', 'Beverly',
    'Kimberly', 'Ruth', 'Amber', 'Emy', 'Chloe', 'Chelsea', 'Rose',
    'Lilian', 'Linda', 'Evelyn', 'Clover', 'Bonnie', 'Sandy', 'Briana',
    'Trinity', 'Dorothy', 'Brooke', 'Carrie', 'Courtney', 'Wendy',
    'Destiny', 'Florence', 'Grace', 'Lindsay', 'Paige', 'Ivy', 'Jane',
    'Maggie', 'Angel', 'April', 'Haley', 'Mandy', 'Nancy', 'Jill',
    'Kate', 'Jolie', 'Kristen', 'Elinor', 'Becky', 'Heather', 'Morgan',
    'Leah', 'Mollie', 'Chantal', 'Pam', 'Edyth', 'Aretha', 'Madison',
    'Raven', 'Mindy', 'Caitlin', 'Bethany', 'Whitney', 'Audrey', 'Faith',
    'Holly', 'Hope', 'Cadence', 'Daisy', 'Bridget', 'Justine', 'Carly',
    'Jocelyn', 'Cindy', 'Lanie', 'Lacy', 'Lora', 'Liz', 'Reese',
    'Nelly', 'Liberty',
    // Male names
    'Dylan', 'Bruce', 'James', 'Thomas', 'Jimmy', 'Oliver', 'Michael',
    'Matthew', 'Miles', 'Maxwell', 'Maverick', 'Mark', 'William',
    'Benjamin', 'John', 'Richard', 'Ethan', 'Anthony', 'Henry', 'Tyler',
    'Ryan', 'Franklin', 'Douglas', 'Patrick', 'Archie', 'Eric', 'Brian',
    'Drake', 'Donald', 'Arnold', 'Andrew', 'Andy', 'Adam', 'Norman',
    'Oscar', 'Jack', 'Dereck', 'Finn', 'Jordan', 'Phillip', 'Elvis',
    'Albert', 'Calvin', 'Dave', 'Alfred', 'Jacob', 'Dean', 'Billy',
    'Peter', 'Joseph', 'Jasper', 'Ken', 'Marvin', 'Ralph', 'Nick',
    'Gregory', 'Jeffrey', 'Blake', 'Conrad', 'Gibson', 'Brad', 'Riley',
    'Justin', 'Remy', 'Harold', 'Laurence', 'Jeremy', 'Chester', 'Howard',
    'Alvin', 'Chad', 'Eddy', 'Chuck', 'Elliott', 'Barney', 'Barry',
    'Cliff', 'Floyd', 'Robert', 'Martin', 'Neil', 'Chandler', 'Damon',
    'Leopold', 'Clarence', 'Clement', 'Connor', 'Grant', 'Kobe', 'Melvin',
    'Hugh', 'Irving'
]

EntityEvents.spawned('project_tacz:android', event => {
    const entity = event.entity
    const rank = RANKS[Math.floor(Math.random() * RANKS.length)]
    const name = NAMES[Math.floor(Math.random() * NAMES.length)]
    entity.customName = Component.literal(`${rank} ${name}`)
    entity.setCustomNameVisible(false)
})
