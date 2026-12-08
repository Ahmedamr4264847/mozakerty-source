// Big review passages for every 5-day block. Written from the words of the five days
// before the block, so he reads the same vocabulary again inside a longer text.
export type ConsolQ = { q: string; opts: string[]; a: number };
export type ConsolPassage = { id: string; title: string; text: string; qs?: ConsolQ[] };
export type ConsolBlock = { after: number; from: number; to: number; level?: string; passages: ConsolPassage[] };

export const CONSOL: ConsolBlock[] = [
  {
    "after": 5,
    "from": 1,
    "to": 5,
    "level": "A1",
    "passages": [
      {
        "id": "a1c5p1",
        "title": "A week at home",
        "text": "I am twenty years old and I have an apartment in a big city. I live in a big city with my family in a small apartment. My bedroom is next to the bathroom, and my bed is below the clock. Every morning I have breakfast with my brother and my baby cousin. I put the bread and the butter in a box on the table, then I clean the table and add a bottle of water. My aunt is an actress and she works in the centre of the city. My brother is an artist. He is a big man, and he is very busy, but he is never angry. My aunt lives across the street. She has a cat and a bird, and in autumn she brings apples and bananas to my apartment. On my birthday in April she gives me a card and a cake with chocolate. I love my family and I am happy at home.",
        "qs": [
          {
            "q": "Where does he live?",
            "opts": [
              "In a small apartment in a big city",
              "In a big house in a small town",
              "In a hotel in the centre",
              "In a flat near the airport"
            ],
            "a": 0
          },
          {
            "q": "Who brings apples and bananas in autumn?",
            "opts": [
              "His mother",
              "His aunt",
              "His brother",
              "His cousin"
            ],
            "a": 1
          },
          {
            "q": "When is his birthday?",
            "opts": [
              "In April",
              "In August",
              "In autumn",
              "In December"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "a1c5p2",
        "title": "A day in the city",
        "text": "In the morning I get up at eight and I check my bag. In my bag I have my camera, my card and my book. I call my cousin and we agree to meet at the cafe near the bank. Coffee there is cheap, and the cake costs only one cent, so the bill is never big. Then we take the bus to the cinema. I want to choose a concert with a band and a young actor, because the last one was boring. The cinema is cool and clean, and the cost is not high. After the concert we walk around the old part of the city. The air is cold in the afternoon, so I put on my coat and my boots. I buy a blue bag for my cousin and a black card for my aunt, and I carry both home in one box. It is a good day, and I am never bored in this city.",
        "qs": [
          {
            "q": "Where do Adam and his cousin meet?",
            "opts": [
              "At the bank",
              "At the cafe near the bank",
              "At the cinema",
              "At the college"
            ],
            "a": 1
          },
          {
            "q": "Why does he put on his coat and boots?",
            "opts": [
              "Because it is raining",
              "Because the air is cold in the afternoon",
              "Because he is going to the beach",
              "Because the cinema is cold"
            ],
            "a": 1
          },
          {
            "q": "What does he buy for his cousin?",
            "opts": [
              "A blue bag",
              "A black card",
              "A camera",
              "A book"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "a1c5p3",
        "title": "College and work",
        "text": "I am at a college in the capital, and my class has twenty adults. Our classroom is small, but there is a computer on every table. In the classroom we check a chart, and the answer is correct. If my answer is not correct, she says the right one and I write it in my book. After class I read a short article on my blog and compare two charts about the cost of chocolate in my country. My cousin works at the same college. He wants a career in a big company, and he says the best way to begin is a conversation with the actress. In the afternoon we go to the club: there is a concert with a band, and the activity is free for adults. I am not a good cook, and I can make a carrot cake, and my friends say my cooking is amazing. At the age of twenty I am busy, but I am happy with my life.",
        "qs": [
          {
            "q": "What do they check in the classroom?",
            "opts": [
              "A chart",
              "A camera",
              "A coat",
              "A clock"
            ],
            "a": 0
          },
          {
            "q": "Where does his cousin work?",
            "opts": [
              "At the same college",
              "In a cafe",
              "At the cinema",
              "At the bank"
            ],
            "a": 0
          },
          {
            "q": "What can he cook and make?",
            "opts": [
              "Chicken and cheese, and a carrot cake",
              "Bread and butter",
              "A chocolate cake",
              "A banana cake"
            ],
            "a": 0
          }
        ]
      }
    ]
  },
  {
    "after": 5,
    "from": 1,
    "to": 5,
    "level": "A2",
    "passages": [
      {
        "id": "a2c5p1",
        "title": "A young architect",
        "text": "My cousin is a young architect, and her ability to make a picture of a building in a few minutes is famous in her office. She is able to work alone, but she prefers a team: her colleague and her assistant are always in the background of her plans. Last year she had the chance to apply for a competition, and her design got an award. She had to attend a conference in another city, and the airline left her bag in another city, which was an awful accident, although nothing was in it. She does not complain: she says every problem is an advantage if you look at it carefully. She is not very active online, and she does not advertise her work, but people find her anyway through the app of the company. She likes ancient architecture, and she collects photos of old castles and bridges. She has already accepted a place abroad, and she wants to achieve something real in advertising. Actually, her adventure started with a small advertisement in a newspaper, and the weather did not affect her plans. She walked along the coast almost every day, and she felt alive. There is no alternative: the rules do not allow her to stay against her will.",
        "qs": [
          {
            "q": "What did her design win?",
            "opts": [
              "A new office",
              "A competition and an award",
              "A trip abroad",
              "A bag"
            ],
            "a": 1
          },
          {
            "q": "What happened to her bag?",
            "opts": [
              "The airline left it in another city",
              "She lost it in the park",
              "A man took it",
              "It was in the office"
            ],
            "a": 0
          },
          {
            "q": "How do people find her work?",
            "opts": [
              "In a newspaper",
              "At the church",
              "Through the app of the company",
              "From her assistant"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "a2c5p2",
        "title": "A charity day",
        "text": "On Saturday our community had a day for charity in the park near the church. Anybody could come, and we collected a large amount of cash for a small hospital. My cousin is an athlete, and he ran to advertise the event: he is in very good condition, and he was not tired at all. A chef from the restaurant next door boiled beans and cooked beef, and there was a bowl of fruit for anybody who did not eat meat. The audience was mostly young, and the average age was about twenty. There was a concert with a classical guitar, and a woman played three songs. In the evening the air was clear and cool, and the weather was good. I gave a bit of my time and some biscuits, and I felt part of something good.",
        "qs": [
          {
            "q": "Where was the charity day?",
            "opts": [
              "At the hospital",
              "In the restaurant",
              "In the park near the church",
              "At the office"
            ],
            "a": 2
          },
          {
            "q": "What did the chef cook?",
            "opts": [
              "Beans and beef",
              "Fish and rice",
              "Soup and bread",
              "Only fruit"
            ],
            "a": 0
          },
          {
            "q": "What was the average age of the audience?",
            "opts": [
              "About forty",
              "About twenty",
              "About sixty",
              "About ten"
            ],
            "a": 1
          }
        ]
      },
      {
        "id": "a2c5p3",
        "title": "A bad day",
        "text": "On Monday I had an accident on my way to work: my bike went over a broken bottle near the bridge, and my ankle was bad. A man in a car stopped and helped me; he was careful and kind, and he took me to the hospital. The doctor said the bone was fine, but I had to keep my leg up and put ice on it. I could not go to the office, so I gave a message to my boss and explained the situation. He was completely kind, and my colleague said he would finish the report for me. In the afternoon I was asleep on the chair with a carpet over my legs, and I watched a comedy on television: a cartoon about a clever bear who wants to be a businessman. It was not a bad accident, but I will avoid that road in future.",
        "qs": [
          {
            "q": "What did he hit near the bridge?",
            "opts": [
              "A car",
              "A broken bottle",
              "A dog",
              "A tree"
            ],
            "a": 1
          },
          {
            "q": "What did the doctor say?",
            "opts": [
              "The bone was fine but he must keep his leg up",
              "He must go to hospital",
              "He broke his ankle",
              "He could not walk for a month"
            ],
            "a": 0
          },
          {
            "q": "Who offered to finish the report?",
            "opts": [
              "His boss",
              "The doctor",
              "The man in the car",
              "His colleague"
            ],
            "a": 3
          }
        ]
      }
    ]
  },
  {
    "after": 5,
    "from": 1,
    "to": 5,
    "level": "B1",
    "passages": [
      {
        "id": "b1c5p1",
        "title": "An ambitious candidate",
        "text": "My cousin is an ambitious candidate for a job at a commercial bank in the central branch. Her application arrived on time, and the agent attached her academic record to the form. She has a basic knowledge of currency and current accounts, and her attitude to clients is calm and cheerful. At the interview she had to analyse a complex case and conclude with a clear opinion. She did not cheat, and she did not apologize for her direct manner: she just explained her aim. The manager, a confident man with a loud voice, was absolutely amazed by her balance of skills. She has the ambition to become the head of the department, and she is aware that the competition is strong. A week later the bank made an announcement: she got the job, and her achievement was the talk of the campus. I could not afford the new camera, so my teacher advised me to wait for the arrival of the cheaper model, and she promised to announce the new price on the board of the campus. I really appreciate her help. The brand is on the ad, and the album is in the window. She has a brave plan.",
        "qs": [
          {
            "q": "Where is the bank branch?",
            "opts": [
              "Near the border",
              "In the central area",
              "On the campus",
              "In the countryside"
            ],
            "a": 1
          },
          {
            "q": "What was the manager amazed by?",
            "opts": [
              "Her balance of skills",
              "Her loud voice",
              "Her application date",
              "Her costume"
            ],
            "a": 0
          },
          {
            "q": "What did the bank announce a week later?",
            "opts": [
              "That the branch was closing",
              "That the competition was cancelled",
              "That she got the job",
              "That the agent had left"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b1c5p2",
        "title": "A village celebration",
        "text": "Last summer I went to a celebration in a cottage in the countryside near the border. The atmosphere was warm: a band played old music, and the captain of the local team told jokes about his childhood. There was a bake sale with bread and jam, and a woman in a costume showed us a collection of coins from the last century. The beauty of the garden attracted a lot of visitors, and the cultural programme was the main attraction of the day. A young man with a beautiful voice played in front of the whole village, and nobody could bother him, not even the noise of the children. In the evening we sat on the grass and watched the sky. I admire that simple way of life, and I believe it is a good basis for a happy community.",
        "qs": [
          {
            "q": "Where was the celebration?",
            "opts": [
              "In a hotel in the city",
              "In a cottage in the countryside",
              "On a campus",
              "At the border office"
            ],
            "a": 1
          },
          {
            "q": "What did the woman in a costume show?",
            "opts": [
              "A collection of coins",
              "A collection of costumes",
              "A map",
              "A band"
            ],
            "a": 0
          },
          {
            "q": "What does the writer believe about that way of life?",
            "opts": [
              "It is too simple",
              "It is a good basis for a happy community",
              "It is expensive",
              "It is disappearing"
            ],
            "a": 1
          }
        ]
      },
      {
        "id": "b1c5p3",
        "title": "A difficult week",
        "text": "The battery of my laptop died on Monday, and I could not access my documents, which was an annoying addition to an already difficult week. My appointment with the dentist was at nine, and I arrived approximately ten minutes late because of a block in the road. I had to admit that I was careless with my time. On Wednesday a chemical smell in the building started the alarm, and the fire service came. The consequence was a long meeting with the owner and a formal complaint from two neighbours. I wanted to concentrate and to keep my balance: I made a list of each category of problem, attached a clause to the agreement with the owner of the flat, and asked a colleague to assist me. By Friday the situation was under control, and I could finally breathe.",
        "qs": [
          {
            "q": "Why was he late for the dentist?",
            "opts": [
              "Because he woke up late",
              "Because the alarm rang",
              "Because of a block in the road",
              "Because of the rain"
            ],
            "a": 2
          },
          {
            "q": "What set off the alarm on Wednesday?",
            "opts": [
              "A chemical smell",
              "A fire in the kitchen",
              "A loud noise",
              "A broken battery"
            ],
            "a": 0
          },
          {
            "q": "Who sent a formal complaint?",
            "opts": [
              "The dentist",
              "Two neighbours",
              "The landlord",
              "His colleague"
            ],
            "a": 1
          }
        ]
      }
    ]
  },
  {
    "after": 5,
    "from": 1,
    "to": 5,
    "level": "B2",
    "passages": [
      {
        "id": "b2c5p1",
        "title": "A town meeting about a new road",
        "text": "The county council gathered on Monday to debate the budget for a new road. The agenda included an assessment of the traffic, and the administration had asked an agency to calculate the capacity of each section. The chief engineer gave a brief but accurate report: he cited the figures for the annual number of accidents, and he did not attempt to hide the fact that the cost would increase the debt. A citizen from the village near the barrier said the road would be an additional cost, and her anger was apparent. The committee acknowledged the concern and approved a different plan: a broader curve at the bend and a barrier of bushes along the side. I was glad about the courage of the woman, and by the confidence of the engineer. The crisis was a crucial test of the bond between the crew: a bullet hit a cable, and the collapse of the roof was a constant danger. A capable civil engineer had to construct an additional support, and the whole construction was a decent achievement. The commission declared that the debt would decrease, and the corporate budget was under constant pressure. I could not help but criticize the conservative approach, and my criticism was a classic example of a confusing conflict.",
        "qs": [
          {
            "q": "What did the council meet to debate?",
            "opts": [
              "The budget for a new road",
              "The price of bushes",
              "The annual festival",
              "A new school"
            ],
            "a": 0
          },
          {
            "q": "What did the engineer admit?",
            "opts": [
              "The cost would increase the debt",
              "The road was already built",
              "The council had no money",
              "The village had no water"
            ],
            "a": 0
          },
          {
            "q": "What did the committee approve?",
            "opts": [
              "A different plan with a broader curve and bushes",
              "A new hospital near the road",
              "A higher budget for the crew",
              "A second road through the village"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "b2c5p2",
        "title": "A diagnosis",
        "text": "My aunt was anxious for weeks before her assessment at the hospital. The doctor explained that a small group of cells was not normal, and that she would need a cure that could take months. She did not beg or blame anybody: she listened, asked an appropriate question about the side effects, and then decided to adopt a calmer routine. She is a woman of great courage, and her confidence helped the whole family. She takes a short walk every day to keep her breath, and she avoids any food with bacteria. The treatment is not comfortable, but the results are consistent, and the doctors are convinced that she will get better. I accompany her to each appointment, and I have acquired a new respect for the nurses.",
        "qs": [
          {
            "q": "Why was the aunt anxious?",
            "opts": [
              "She was waiting for an assessment at the hospital",
              "She lost her job",
              "She had to move house",
              "Her car crashed"
            ],
            "a": 0
          },
          {
            "q": "What does she do every day?",
            "opts": [
              "She runs five kilometres",
              "She takes a short walk",
              "She works in the garden",
              "She visits the doctor"
            ],
            "a": 1
          },
          {
            "q": "What are the doctors convinced of?",
            "opts": [
              "That she will get better",
              "That she needs an operation",
              "That the treatment is useless",
              "That she must stay in bed"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "b2c5p3",
        "title": "A local news story",
        "text": "The local broadcast opened with a crash on the main road: a car hit a barrier and the driver lost control. The crew arrived in minutes, and the camera captured the scene from a wide angle. The police said the driver was not armed, but they accused him of driving too fast in the rain. The report was brief and, apparently, accurate. Afterwards the presenter interviewed a critic of the new traffic rules, who argued that the county had approved the plan without a proper assessment. The story caused a bitter debate on social media, and a number of citizens asked the council to cancel the plan. I do not want to blame the driver, but the accident was a clear warning: the road is too narrow for such a capacity of cars. The committee could not abandon the project: the actual cost was acceptable, and the engineer had to adapt the design to the artificial surface of the site. Nobody could alter the approach without the approval of the council, and the appeal for aid came after the anniversary of the accident. An aircraft and a group of armed men appeared in the report, but the aggressive voice was an artificial aspect of the story. I was ashamed of my own artistic choice, and I had to assess the affair again. The absolute truth is that no plan can advance without money.",
        "qs": [
          {
            "q": "What happened on the main road?",
            "opts": [
              "A car hit a barrier",
              "A tree fell",
              "A bus stopped",
              "A fire started"
            ],
            "a": 0
          },
          {
            "q": "What did the police accuse the driver of?",
            "opts": [
              "Driving without a licence",
              "Driving too fast in the rain",
              "Hitting a person",
              "Ignoring a red light"
            ],
            "a": 1
          },
          {
            "q": "What did the citizens ask the council to do?",
            "opts": [
              "Build a new road",
              "Change the presenter",
              "Interview the driver",
              "Cancel the plan"
            ],
            "a": 3
          }
        ]
      }
    ]
  },
  {
    "after": 10,
    "from": 6,
    "to": 10,
    "level": "A1",
    "passages": [
      {
        "id": "a1c10p1",
        "title": "At my grandparents' farm",
        "text": "My grandfather and my grandmother live on a farm far from the city. My grandfather is a farmer and he has a cow, a big dog and a garden full of fruit. Every Friday my father drives us there in his old car. My dad is not a fast driver, so the drive takes an hour, but the day is always good. My grandmother gives us a glass of cream and a cup of coffee, and for dinner there is a delicious dish of fish, and fruit after it. My grandfather tells us about the farm, and he describes each animal. He says one day I can help him fill the water and cut the fruit. In December, when it is dark early, there is a small festival on the farm with food and dancing, and my cousin is a dancer there. I love that evening, and I am always happy when we drive home in the dark.",
        "qs": [
          {
            "q": "How do they travel to the farm?",
            "opts": [
              "By bus",
              "In their father's old car",
              "By train",
              "On foot"
            ],
            "a": 1
          },
          {
            "q": "What does the grandmother give them?",
            "opts": [
              "A glass of cream and a cup of coffee",
              "A glass of milk and a cup of tea",
              "A cup of coffee and a cake",
              "A bottle of water and an apple"
            ],
            "a": 0
          },
          {
            "q": "When is the festival on the farm?",
            "opts": [
              "In December",
              "In February",
              "In August",
              "In April"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "a1c10p2",
        "title": "The exam week",
        "text": "In our geography course we have a final exam, and the course is easy. The course is difficult, so he gives us an example for each part and asks us to describe a place in a short dialogue with a friend. I open my dictionary, find the words I forget, and write a description of my street with one detail for each house. At my desk I do one exercise every evening, and on the fifth day I finish the last form. There are two parts in the exam: forty for the first part and fifty for the second, and each answer is easy if you read the dialogue well. My friend and I discuss the answers after the course. I do not want to be eighteen and still afraid of an exam, so I decide to read a little every day and enjoy the free time after it.",
        "qs": [
          {
            "q": "What does the geography course end with?",
            "opts": [
              "A final exam",
              "A football game",
              "A long drive",
              "A big dinner"
            ],
            "a": 0
          },
          {
            "q": "How much is the first part of the exam?",
            "opts": [
              "Forty",
              "Fifteen",
              "Fifty",
              "Eighteen"
            ],
            "a": 0
          },
          {
            "q": "What does he decide to do every day?",
            "opts": [
              "Read a little",
              "Drive to the farm",
              "Dance all evening",
              "Eat a big dinner"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "a1c10p3",
        "title": "An evening in the city",
        "text": "Last Friday there was a famous festival in the east of the city. Everybody in my family was excited, because my favourite dancer danced and the event was free. We did not drive: the streets were dangerous and dark, so we took the car and my dad was the driver. There were people from many places, and the culture was different, but everyone was friendly and it was easy to have a conversation with a customer or a dancer in the front. A girl from my class was there with her girlfriend, and we danced together for an hour. I do not know the future, and that is a fact, but that evening I had a fantastic feeling: my face was hot and I could not stop dancing. We said goodbye in the dark and I was happy all week.",
        "qs": [
          {
            "q": "Why was the drive dangerous?",
            "opts": [
              "The streets were dangerous and dark",
              "The car was too small",
              "The driver was ill",
              "The event was expensive"
            ],
            "a": 0
          },
          {
            "q": "How did the family feel before the festival?",
            "opts": [
              "Bored",
              "Excited",
              "Angry",
              "Afraid"
            ],
            "a": 1
          },
          {
            "q": "When did they say goodbye?",
            "opts": [
              "In the dark",
              "At midnight",
              "In the morning",
              "After dinner"
            ],
            "a": 0
          }
        ]
      }
    ]
  },
  {
    "after": 10,
    "from": 6,
    "to": 10,
    "level": "A2",
    "passages": [
      {
        "id": "a2c10p1",
        "title": "A detective story",
        "text": "The detective in my favourite fiction is an expert on crime, and he can count every figure in a room in one minute. In one story a criminal disappears from a train between two stations, and nobody can explain how. The detective does not disagree with the police: he follows the evidence exactly and writes a document for the police. He finds a hair on a glass in the cupboard and a small error in the diary of the dead man. The ending is excellent: the man is not dead, and the death in the newspaper was a lie. I like this kind of fiction because it makes me think, and the language is exact. Consider the context of the sentence, and continue to read the full paragraph before you copy the answer correctly. A couple of students in the crowd were very creative, and they used a cooker, a cross and a map of the continent to explain the idea. It was a crazy plan, but they could control the crowd.",
        "qs": [
          {
            "q": "What does the detective find in the cupboard?",
            "opts": [
              "A mark from a finger on a glass",
              "A document for the police",
              "A cup of tea",
              "A small knife"
            ],
            "a": 0
          },
          {
            "q": "What happens at the end?",
            "opts": [
              "The man is not dead",
              "The detective loses his bag",
              "The police find the money",
              "The man leaves the country"
            ],
            "a": 0
          },
          {
            "q": "Why does the writer like this kind of fiction?",
            "opts": [
              "It is short",
              "It makes him think",
              "It is funny",
              "It is cheap"
            ],
            "a": 1
          }
        ]
      },
      {
        "id": "a2c10p2",
        "title": "My new job",
        "text": "I finally got a job in a factory that makes electrical equipment. My employer is fair, and every employee gets a short break every two hours. The engine of the machine is a danger to my ears, so I cover them. The work is not easy, but I earn enough to pay for my electricity and my phone bill. My department has an excellent engineer, and she explains each part exactly. On my first day I made a small error, and she said it was not a disaster: everybody fails once. The factory is at the corner of a long road, opposite a small gallery. After work I usually cycle home, except when the weather is bad. The data contain a clear decision for the director: the digital device can help us to develop a new design, and the discussion was definitely useful. Either the designer or the engineer must control the cost, and the distance is not a danger. I dream of a drama about a deep desert, and I could easily drop the double credit.",
        "qs": [
          {
            "q": "What does the factory make?",
            "opts": [
              "Cars",
              "Electrical equipment",
              "Furniture",
              "Clothes"
            ],
            "a": 1
          },
          {
            "q": "What did the engineer say about his error?",
            "opts": [
              "It was not a disaster",
              "He must pay for it",
              "He should leave the job",
              "It was a crime"
            ],
            "a": 0
          },
          {
            "q": "How does he usually go home after work?",
            "opts": [
              "By bus",
              "By car",
              "By bicycle",
              "On foot"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "a2c10p3",
        "title": "Education and health",
        "text": "Education in my country depends a lot on the family, and the environment at home has a big effect on a child. My sister is a dentist, and she says sugar is the first factor in a disease of the tooth. She finished a degree in the capital, and her daily routine is full: she gets up at six, eats a fresh breakfast, and reads a page of an essay before work. She has an excellent education, and she can express an idea in an easy way. She keeps her equipment clean and her fridge empty of cakes and biscuits. Once she was very sick with flu, and she had to stay in bed for a week. She did not enjoy it, but she used the time to download a course on the internet and to draw in her diary.",
        "qs": [
          {
            "q": "What does the sister say is the main factor in a disease of the tooth?",
            "opts": [
              "Sugar",
              "Salt",
              "Coffee",
              "Fruit"
            ],
            "a": 0
          },
          {
            "q": "What does she do before work?",
            "opts": [
              "Reads a page of an essay",
              "Runs five kilometres",
              "Cooks dinner",
              "Watches television"
            ],
            "a": 0
          },
          {
            "q": "What did she do when she had flu?",
            "opts": [
              "She went to work",
              "She downloaded a course and drew in her diary",
              "She travelled abroad",
              "She visited the dentist"
            ],
            "a": 1
          }
        ]
      }
    ]
  },
  {
    "after": 10,
    "from": 6,
    "to": 10,
    "level": "B1",
    "passages": [
      {
        "id": "b1c10p1",
        "title": "A documentary",
        "text": "The editor of our local paper asked me to write about a documentary on the history of the eastern economy. The episode I watched was fascinating: it showed how a whole generation moved from farming to industry in a decade, and how the growth of the towns changed the environment. The presenter was an experienced woman with a gentle voice, and she did not hide the damage of the past. There was an exhibition in the entrance hall with a diagram of the old railway and a frame of a photograph of the first factory. The film was fairly honest about the difficulties, and it explained the definition of each economic term in a simple way. I watched it twice, and I felt grateful for the effort of the team. The curtain in the hall was old, and the custom was to decorate it with a diamond pattern before each departure. Our destination was a small town, and the development of the road was a disadvantage for the farmers, who had to divide the land. I was disappointed by the dirt on the seats, and the discount was disappointing. I dislike complaining, so I decided to donate the money to the village.",
        "qs": [
          {
            "q": "What did the documentary show?",
            "opts": [
              "How a generation moved from farming to industry",
              "How a factory was built",
              "The life of the editor",
              "The history of farming"
            ],
            "a": 0
          },
          {
            "q": "What was in the entrance hall?",
            "opts": [
              "A helicopter",
              "An exhibition with a diagram",
              "A photograph of the editor",
              "A boat"
            ],
            "a": 1
          },
          {
            "q": "How many times did the writer watch the film?",
            "opts": [
              "Once",
              "Three times",
              "Twice",
              "He did not watch it"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b1c10p2",
        "title": "An emergency in the town",
        "text": "Last winter a flood hit the town after three days of heavy rain. The water came directly into the garage and covered the flour and the goods in the store. The heating stopped, the fridge was frozen, and the dust turned into dirt. The emergency services arrived with a helicopter and a small boat, and they helped every family on the edge of the river. My neighbour, a generous man with a strong sense of duty, gave his gloves and his fuel to the emergency team. It was frightening for the children, but nobody was hurt, and the town was glad to see the water go down. The damage was heavy and the financial cost was high, but the friendship between the neighbours was stronger in that week.",
        "qs": [
          {
            "q": "What hit the town last winter?",
            "opts": [
              "A flood",
              "An earthquake",
              "A storm of dust",
              "A fire"
            ],
            "a": 0
          },
          {
            "q": "What did the neighbour give to the emergency team?",
            "opts": [
              "His boat",
              "His garage",
              "His gloves and his fuel",
              "His store"
            ],
            "a": 2
          },
          {
            "q": "What was stronger in that week?",
            "opts": [
              "The friendship between the neighbours",
              "The bridge over the river",
              "The price of the fuel",
              "The number of the students"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "b1c10p3",
        "title": "Learning a trade",
        "text": "My cousin is determined to finish her engineering degree, and she works every day despite the difficulty of the course. Her teachers encourage her to examine each problem in detail and to define the expected result before she starts. Last month she had to deliver a talk with a diagram of a small bridge, and she used a fixed frame to show the forces. She was a little embarrassed at the beginning, and one question from the class was embarrassing, but she answered equally well. The department has an exhibition every year, and employers come to hire the best graduates. She wants to explore the market before she signs anything, and she does not doubt that the effort will pay. In her favour, she is serious and she never gets a grade below the average.",
        "qs": [
          {
            "q": "What degree is the cousin finishing?",
            "opts": [
              "Medicine",
              "Engineering",
              "Law",
              "Economics"
            ],
            "a": 1
          },
          {
            "q": "What did she use to show the forces?",
            "opts": [
              "A fixed frame",
              "A photograph",
              "A video",
              "A diagram of the market"
            ],
            "a": 0
          },
          {
            "q": "What does she want to do before she signs anything?",
            "opts": [
              "Change her course",
              "Ask her teachers for money",
              "Explore the market",
              "Move abroad"
            ],
            "a": 2
          }
        ]
      }
    ]
  },
  {
    "after": 10,
    "from": 6,
    "to": 10,
    "level": "B2",
    "passages": [
      {
        "id": "b2c10p1",
        "title": "A new business",
        "text": "Two former colleagues of mine decided to establish a small firm in the industrial district of the city. They had a detailed draft of the plan, and they used their own money as the initial fund. The bank asked for a guarantee, and the grant from the council covered only a small part of the expense. Their enthusiasm was impressive, but the first year was a real examination of their strength: a delay in delivery, a dishonest partner, and a depressing amount of documents. They did not deny the problems, and they did not dismiss the feedback of their customers. Gradually the income improved, and the firm started to generate a decent profit. They insist that the key was discipline: a firm schedule, an efficient team, and the faith that the whole idea was worth the risk.",
        "qs": [
          {
            "q": "Where did they establish the firm?",
            "opts": [
              "In the city centre",
              "In the industrial district",
              "Near the sea",
              "In a village"
            ],
            "a": 1
          },
          {
            "q": "What covered only a small part of the expense?",
            "opts": [
              "The grant from the council",
              "The bank loan",
              "Their savings",
              "The profit"
            ],
            "a": 0
          },
          {
            "q": "What do they insist was the key?",
            "opts": [
              "Luck",
              "A big loan",
              "Discipline",
              "A new office"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b2c10p2",
        "title": "A documentary about the sea",
        "text": "The documentary was an extraordinary exploration of the depth of the ocean. The camera could float at any angle, and it was flexible enough to enter a hollow rock without any harm to the creature inside. The images illustrate the distribution of life in the deepest water, and they emphasize how weak the entire system is. An expert on the sea explains that an increase in temperature can expose a whole group of fish to infection, and that the effect is harmful. The programme does not imply that the situation is bad: it shows a project that aims to improve the care of the coast, and it highlights the initiative of a small village that stopped hunting in the sea. I was deeply impressed, and I felt a sudden desire to learn more.",
        "qs": [
          {
            "q": "What did the camera explore?",
            "opts": [
              "A hollow rock on land",
              "The depth of the ocean",
              "A village in the bay",
              "A laboratory"
            ],
            "a": 1
          },
          {
            "q": "What can an increase in temperature do?",
            "opts": [
              "Expose a whole species to infection",
              "Improve the distribution of life",
              "Enhance the coast",
              "Stop the hunting"
            ],
            "a": 0
          },
          {
            "q": "What did the small village stop doing?",
            "opts": [
              "Hunting in the sea",
              "Fishing in the river",
              "Building near the coast",
              "Selling the boats"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "b2c10p3",
        "title": "A family story",
        "text": "My grandmother has a wonderful sense of humour, and her household is always full of laughter. She is a former nurse with a grand sense of honour, and she does not hesitate to correct anybody who is impatient with a child. Her story illustrates the life of the district fifty years ago: a dozen people in one building, a single bathroom in the yard, and a firm rule that nobody ate before the elderly. She has faith in young people, and she says the only fault of my generation is that we do not forgive easily. She keeps a small feather in a box as a memory of her first journey abroad, and she says that a good heart is worth more than a grand estate. I must thank her for a great deal. The editor had to edit the new edition of the report, and the demand for a dramatic change was clear. The workers were delighted to display their work, and a deliberate plan to distribute the money would deserve respect. I detect a depressed mood in the division between the domestic and the foreign market, and the figures drag downwards. Nobody can dominate the discussion, and a desperate attempt to dig deeper would only create a deliberate delay.",
        "qs": [
          {
            "q": "What was the grandmother's job?",
            "opts": [
              "A nurse",
              "A teacher",
              "A writer",
              "A farmer"
            ],
            "a": 0
          },
          {
            "q": "What does she keep in a box?",
            "opts": [
              "A photo",
              "A small feather",
              "A letter",
              "A ring"
            ],
            "a": 1
          },
          {
            "q": "What does she say is the only fault of the writer's generation?",
            "opts": [
              "That they work too much",
              "That they do not read",
              "That they do not forgive easily",
              "That they travel too much"
            ],
            "a": 2
          }
        ]
      }
    ]
  },
  {
    "after": 15,
    "from": 11,
    "to": 15,
    "level": "A1",
    "passages": [
      {
        "id": "a1c15p1",
        "title": "A new job",
        "text": "In March my cousin had an interview for a job in a large company in the city. She read all the information on the internet, made a list of her ideas in the library, and learned the main facts about the company. The meeting was at nine in the morning, so she left home early with her new jacket on. The man from the company asked her about her hobby and her interest in the job, and her answers were long and interesting. A week later a letter came to her home: she is now a member of the group. Her job is to keep the machine in the hotel working, and to help the group with the modern model. She says the most important thing is to learn from each mistake, and that a good idea can come from anyone. I am interested in the same work, so I hope to have the same job next year. The money is not big, but the job is a good start.",
        "qs": [
          {
            "q": "Where did the cousin read the information about the company?",
            "opts": [
              "In a newspaper",
              "On the internet",
              "In a letter",
              "At the library"
            ],
            "a": 1
          },
          {
            "q": "When was the meeting?",
            "opts": [
              "At nine in the morning",
              "At half past seven",
              "At noon",
              "In the evening"
            ],
            "a": 0
          },
          {
            "q": "What is her job now?",
            "opts": [
              "To keep the machine in the hotel working and help with the model",
              "To teach English in a school",
              "To drive a bus in the city",
              "To cook in a restaurant"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "a1c15p2",
        "title": "A healthy month",
        "text": "My neighbour wants to be healthy, so in January he decided to change his life. Every morning he walks four kilometres to the gym near his house, and he does exercise for one hour. He does not eat much meat, and he drinks milk and juice instead of coffee. At lunch he has a small meal with meat, and only a little ice in his water, even when the day is hot. On his holiday he keeps his horse on a small island near the mountains, and the journey takes half a day. He says the natural air and the long walk on the land there help him more than any doctor. He is never hungry in the evening, and his old jeans are now too big. He hopes to keep this way of life for a year, and then maybe he will take a holiday on an island and grow his own food.",
        "qs": [
          {
            "q": "How far does the neighbour walk every morning?",
            "opts": [
              "One kilometre",
              "Four kilometres",
              "Eight kilometres",
              "Half a kilometre"
            ],
            "a": 1
          },
          {
            "q": "What does he drink instead of coffee?",
            "opts": [
              "Tea",
              "Milk and juice",
              "Water with soup",
              "Hot chocolate"
            ],
            "a": 1
          },
          {
            "q": "Why does he need new jeans?",
            "opts": [
              "His old jeans are too big",
              "His old jeans are too small",
              "His jeans are dirty",
              "He lost his jeans"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "a1c15p3",
        "title": "An evening at home",
        "text": "On Monday night my mother came home late from the market with a big bag: meat, milk, bread and a magazine for me. My father was in the kitchen, and the menu for dinner was small but nice. After the meal my neighbour came in with his guitar, and we listened to music for an hour. My mum laughed at his old hat, and my brother made a movie with his camera and gave it to the family group. For a moment the house was full of music and light, and I did not miss my old flat at all. The news in the newspaper the next morning was negative, as always, but I was happy: I love these small evenings, and I hope we have a hundred more of them this year.",
        "qs": [
          {
            "q": "Where did the mother come from?",
            "opts": [
              "From the market",
              "From the gym",
              "From the hospital",
              "From the museum"
            ],
            "a": 0
          },
          {
            "q": "Who came in with a guitar?",
            "opts": [
              "Her brother",
              "The neighbour",
              "Her father",
              "Her husband"
            ],
            "a": 1
          },
          {
            "q": "What did the brother do with the movie?",
            "opts": [
              "He sent it to the family group",
              "He deleted it",
              "He sold it to a shop",
              "He put it in a book"
            ],
            "a": 0
          }
        ]
      }
    ]
  },
  {
    "after": 15,
    "from": 11,
    "to": 15,
    "level": "A2",
    "passages": [
      {
        "id": "a2c15p1",
        "title": "A letter from my cousin",
        "text": "My cousin is a journalist, and she works for an international paper in the middle of the city. Last week she gave me a long mail about her new job: she has to write about law and government, and she must mention every important item in her report. She is an intelligent woman with a good memory, and her knowledge of the industry is huge. She is not lazy at all: she gets up at five, and she is in the lab or at a lecture by seven. Her manager says she is likely to lead the department next year. She has a lovely flat near a lake, and from her window she can see a hill and a lot of grass. She keeps a lamp, a laptop and a mirror in her room, and a small instrument that she plays when she has a free moment. In general, my uncle plays golf on Sunday, and he keeps a gold cup in the hall as a gift from a guest. His goal is clear, and he greets every visitor happily at the height of summer, when the heat is strong. He is a hero to the children, and they hide behind the door to play a joke on him.",
        "qs": [
          {
            "q": "What does the cousin write about?",
            "opts": [
              "Sport and music",
              "Law and government",
              "Medicine and food",
              "Travel and hotels"
            ],
            "a": 1
          },
          {
            "q": "What does her manager say about her?",
            "opts": [
              "She is likely to lead the department",
              "She must leave the paper",
              "She is lazy",
              "She needs a new laptop"
            ],
            "a": 0
          },
          {
            "q": "What can she see from her window?",
            "opts": [
              "A hall and a gate",
              "A lake and a boat",
              "A hill and a lot of grass",
              "The city centre"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "a2c15p2",
        "title": "A weekend accident",
        "text": "Last Saturday my brother had an injury at the lake: he jumped from a gate and hurt his knee, and his heart was loud and fast. He did not have a headache, but he could not hold the knife and the lemon he was carrying, and everything dropped on the ground. We called a medical car immediately, and a helpful guy from the village took us to the hospital. The doctor said it was not an illness, just a heavy fall, and he gave him medicine for the injury. My brother is not a lazy man, but he had to stay inside for two days. He had a lot of laughter about it later, and he said the lesson was easy: do not jump from a gate when you are carrying a knife.",
        "qs": [
          {
            "q": "What did the brother hurt?",
            "opts": [
              "His head",
              "His knee",
              "His hand",
              "His back"
            ],
            "a": 1
          },
          {
            "q": "Who took them to the hospital?",
            "opts": [
              "A helpful guy from the village",
              "A doctor",
              "The police",
              "A journalist"
            ],
            "a": 0
          },
          {
            "q": "What was the lesson he learned?",
            "opts": [
              "Do not swim in the lake",
              "Do not carry a lemon",
              "Do not call a medical car",
              "Do not jump from a gate while carrying a knife"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "a2c15p3",
        "title": "The music teacher",
        "text": "My aunt is a musician, and she gives an introduction to jazz and to musical music at the school in our town. Her class is informal, and every individual student can choose an instrument: a guitar, a small piano or a musical box that she made herself. She has an incredible ability to identify a note immediately, and she can invent a song in a minute. Last month she got an invitation to a big hall in the capital, and she invited three of her students to play with her. The media wrote about it, and a journalist took an image of the group in the hall. She says luck is a small part of it: the other part is habit and a lot of practice. She has an ideal lifestyle for me, and I hope to manage my time the same way.",
        "qs": [
          {
            "q": "What can every student choose?",
            "opts": [
              "A teacher",
              "An instrument",
              "A song",
              "A hall"
            ],
            "a": 1
          },
          {
            "q": "Where did she get an invitation?",
            "opts": [
              "To a big hall in the capital",
              "To a lab",
              "To a school in the village",
              "To a hotel"
            ],
            "a": 0
          },
          {
            "q": "What does she say luck is?",
            "opts": [
              "Everything",
              "The main thing",
              "A small part of it",
              "Impossible"
            ],
            "a": 2
          }
        ]
      }
    ]
  },
  {
    "after": 15,
    "from": 11,
    "to": 15,
    "level": "B1",
    "passages": [
      {
        "id": "b1c15p1",
        "title": "A local election",
        "text": "The local election is next month, and the issue of the new port is the main topic of every podcast and journal in the northern part of the country. The leading politician wants to invest in the port, and his intention is to import more goods and create jobs. The other speaker, a judge with a calm manner, says the plan lacks a clear measure of its impact on the neighbourhood. On the radio the discussion was heated but peaceful, and the presenter managed to keep the balance. I went to a public meeting in the mall: the organizer had printed a package of papers with a label on each page, and the audience could participate with a question. The performance of both speakers was impressive, and the occasion gave me a clear impression of the two plans. The hurricane was a real danger, and we had to hurry indoors. The indoor hall was a safe place, and an injured man received help. Indeed, the indirect influence of the storm was clear in every street. I do not intend to investigate the identity of the imaginary friend of the son of my cousin, but I admire his intelligence. The main ingredient of the improvement was hard work.",
        "qs": [
          {
            "q": "What is the main issue in the election?",
            "opts": [
              "The new port",
              "The new mall",
              "The price of iron",
              "The school budget"
            ],
            "a": 0
          },
          {
            "q": "What does the leading politician want to do?",
            "opts": [
              "Invest in the port",
              "Close the port",
              "Build a mall",
              "Change the judge"
            ],
            "a": 0
          },
          {
            "q": "Where was the public meeting?",
            "opts": [
              "At the port",
              "In the mall",
              "In the laboratory",
              "In the court"
            ],
            "a": 1
          }
        ]
      },
      {
        "id": "b1c15p2",
        "title": "A photography exhibition",
        "text": "My cousin is a photographer, and her latest work is a narrative in pictures about the life of an immigrant family in a northern city. The exhibition is in an old factory building, and the location is perfect: the iron pipes on the ceiling and the leather chairs give it an old-fashioned look. Each portrait has a small label with the name and the age, and the mixture of colours is incredibly pleasant. She has a real passion for her work, and she does not need luxury: she lives in a small flat with a keyboard, a few books of poetry and a pot of tea. She says the secret is hard work: you must measure the light, lay the camera on a clean layer of cloth, and wait for the right mood.",
        "qs": [
          {
            "q": "What is the exhibition about?",
            "opts": [
              "The life of an immigrant family",
              "The history of a port",
              "A legal case",
              "The poetry of a native writer"
            ],
            "a": 0
          },
          {
            "q": "What does the cousin say the secret is?",
            "opts": [
              "Hard work",
              "A good camera",
              "A big studio",
              "An old building"
            ],
            "a": 0
          },
          {
            "q": "What is in her flat?",
            "opts": [
              "A leather chair and iron pipes",
              "A portrait of a judge",
              "A keyboard and books of poetry",
              "A large studio"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b1c15p3",
        "title": "A legal case",
        "text": "The mystery of the missing painting ended in court last week. The lawyer for the owner said the sale was illegal, and the judge agreed that the evidence was obvious. The official report indicates that the painting was in the laboratory of a famous doctor, and that a small amount of poison was found on the frame. Nobody could ignore the importance of the case, and the media gave it plenty of attention. The man in the case, who was pale and nervous, said he was innocent and that he had no intention to sell anything. The court ordered an immediate check of the payment, and the judge said the loss for the nation was painful. I followed the case in the newspaper every day, and I ought to admit that the ending was a surprise.",
        "qs": [
          {
            "q": "Where was the painting found?",
            "opts": [
              "In the laboratory of a famous doctor",
              "In the house of the lawyer",
              "In the office of the newspaper",
              "In the hall of the court"
            ],
            "a": 0
          },
          {
            "q": "What did the man in the case say?",
            "opts": [
              "That he was innocent",
              "That he sold the painting",
              "That he lost the money",
              "That he was in the laboratory"
            ],
            "a": 0
          },
          {
            "q": "How did the writer follow the case?",
            "opts": [
              "On a podcast",
              "From a friend",
              "At the court",
              "In the newspaper"
            ],
            "a": 3
          }
        ]
      }
    ]
  },
  {
    "after": 15,
    "from": 11,
    "to": 15,
    "level": "B2",
    "passages": [
      {
        "id": "b2c15p1",
        "title": "A parliamentary panel",
        "text": "The official panel opened its investigation into the loan that the bank gave to a regional institute. The minister had to justify the proposal, and the opposition asked for a full publication of the documents. The chief of the panel, a lord with a calm manner, kept the pace of the meeting and did not permit any delay. The main argument was the potential risk to the public pension fund and the regulation of the insurance market. One participant pointed out that the measurement of the outcome was weak, and that the labour cost had been largely ignored. The panel will deliver its report after the summer opening, and the majority is expected to propose a reduction of the maximum amount. I followed the meeting on the radio, and I could not interrupt my own surprise: the logic of the plan was thin.",
        "qs": [
          {
            "q": "What did the panel investigate?",
            "opts": [
              "A loan given to a regional institute",
              "The price of insurance",
              "A new regulation on labour",
              "The pension of a lord"
            ],
            "a": 0
          },
          {
            "q": "What did the opposition ask for?",
            "opts": [
              "A new minister",
              "A full publication of the documents",
              "A second loan",
              "A longer meeting"
            ],
            "a": 1
          },
          {
            "q": "When will the panel submit its report?",
            "opts": [
              "Next week",
              "Before the election",
              "After the summer opening",
              "In December"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b2c15p2",
        "title": "A photographer's landscape",
        "text": "The photography of my cousin has gained popularity in a relatively short time. Her subject is the outer landscape of the country: the wide plain, the high side of a mountain, the raw colour of the soil in the early morning. Her judgement of light is excellent, and she has the nerve to wait hours for the right moment. She keeps a neat register of every frame, and she can recall the exact measurement of the light. She does not rely on luck: her method is pure and logical. Her latest publication is a book of photographs with a short passage of text on each page, and the overall effect is a kind of silent joy. She says the main principle is respect: you observe, you do not pose the world for your own pleasure.",
        "qs": [
          {
            "q": "What is the cousin's subject?",
            "opts": [
              "The outer landscape of the country",
              "Portraits of children",
              "The life of a village",
              "A mountain tunnel"
            ],
            "a": 0
          },
          {
            "q": "What does she keep a register of?",
            "opts": [
              "Every client",
              "Every frame",
              "Every book",
              "Every price"
            ],
            "a": 1
          },
          {
            "q": "What does she say the main principle is?",
            "opts": [
              "Speed",
              "Profit",
              "Respect",
              "Luck"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b2c15p3",
        "title": "A medical mission",
        "text": "A medical mission reached the outer villages last week. The team had a limited supply of medicine, and the load in the truck was heavy: a machine, a monitor, a pile of cloth and a bottle of water. The doctor had to operate in a small room with no proper light, and a nurse had to lean over the sick man for an hour. The lung of the sick man was weak, and his blood pressure was low, so the team gave him air and kept him under observation. The psychologist on the team talked to the family, because the experience was a nightmare for them. Nevertheless, the outcome was good, and the recovery was rapid. The people of the village gave the team a warm welcome, and the children played music to praise them. The launch of the new institution was intended to bring an intense internal debate to an end. The junior members of the league have a licence to interpret the rules, and their lively leadership made a massive difference. The long-term investment will maintain the lower price, and a loose mass of matching parts is the only means we have.",
        "qs": [
          {
            "q": "What did the team have a limited supply of?",
            "opts": [
              "Vaccine",
              "Fuel",
              "Food",
              "Water"
            ],
            "a": 0
          },
          {
            "q": "What did the team give the patient?",
            "opts": [
              "A vaccine",
              "Oxygen",
              "A new lung",
              "A pension"
            ],
            "a": 1
          },
          {
            "q": "What was the outcome?",
            "opts": [
              "Bad, the patient left",
              "Unclear",
              "Good, with a rapid recovery",
              "The team left early"
            ],
            "a": 2
          }
        ]
      }
    ]
  },
  {
    "after": 20,
    "from": 16,
    "to": 20,
    "level": "A1",
    "passages": [
      {
        "id": "a1c20p1",
        "title": "The new office",
        "text": "On Monday morning my mother started a new job in a big office in the north of the city. She takes the bus at a quarter past seven, and she is often there before everyone else. Her desk is opposite a photograph of the sea, and on the table there is a painting of a river and a small boat. She has a phone, a pen, a pencil and a page of paper on the table. Her partner in the project is a quiet man, and he explains each part of the work in a short phrase. They prepare a report every week and send it to the office in the capital. The pay is good, and the price of lunch in the restaurant downstairs is not high. On Saturday she likes to relax at the pool or read a page of her book in the park. She says the work is not easy, but she is positive about it and ready to start. Her aunt is a nurse in the city, and she has a red piano in her room. She is poor, but she is never sad, and she runs by the road every morning.",
        "qs": [
          {
            "q": "Where is the mother's new office?",
            "opts": [
              "In the north of the city",
              "In the south of the city",
              "In the capital",
              "Near the sea"
            ],
            "a": 0
          },
          {
            "q": "What is on the table?",
            "opts": [
              "A painting of a river",
              "A photograph of the sea",
              "A page of paper",
              "A bottle of water"
            ],
            "a": 0
          },
          {
            "q": "What does she do on Saturday?",
            "opts": [
              "She works in the office",
              "She relaxes at the pool or reads in the park",
              "She travels to the capital",
              "She visits the restaurant"
            ],
            "a": 1
          }
        ]
      },
      {
        "id": "a1c20p2",
        "title": "A Saturday at home",
        "text": "Last Saturday I was sick, so I did not go out. In the morning I had a shower, put on a clean shirt and a pair of jeans, and made a sandwich with cheese and salad for breakfast. I added a little salt and pepper to a salad, and I had a glass of orange juice. My room was not clean: shirts on the chair, books on the floor, a pair of shoes under the bed. I put everything in its place and cleaned the table with a page of paper and an old shirt. Then I sat in the kitchen and listened to the radio: there was a programme about a scientist and his work on the sea. In the afternoon the rain was over and the sun came out, so I went to the shop near the park and bought a potato, an onion, a pizza and a bottle of water. I used a pound and a half from my money. It was a quiet day, and I felt better in the evening.",
        "qs": [
          {
            "q": "Why did he stay at home?",
            "opts": [
              "He was sick",
              "It was raining",
              "He had no money",
              "He was on holiday"
            ],
            "a": 0
          },
          {
            "q": "What was the programme on the radio about?",
            "opts": [
              "A scientist and his work on the sea",
              "A singer and his new movie",
              "A driver and his old car",
              "A teacher and her school"
            ],
            "a": 0
          },
          {
            "q": "What did he buy at the shop?",
            "opts": [
              "A pizza and a bottle of water",
              "A shirt",
              "A book",
              "A painting"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "a1c20p3",
        "title": "School and the test",
        "text": "At school our science class had a report on Friday. There were twenty questions, and each answer had to be a full sentence. I read every paragraph of the book again, made a note of the numbers, and repeated the new words to my partner. My partner and I shared a table in the front, and we asked the man to explain one question again. The result was better than the last time, and the reason is easy: I practise a little every day instead of one long night before the exam. In the second period we had art, and I painted a picture of a pig in a garden of plants. My parents were happy with the report, and they said they would pay for a holiday by the sea in September.",
        "qs": [
          {
            "q": "What did he repeat to his partner?",
            "opts": [
              "The new words",
              "The numbers",
              "The painting",
              "The report"
            ],
            "a": 0
          },
          {
            "q": "Why was the result better this time?",
            "opts": [
              "Because he practises a little every day",
              "Because the test was easy",
              "Because his partner helped him",
              "Because he studied one long night"
            ],
            "a": 0
          },
          {
            "q": "What did he paint in the art lesson?",
            "opts": [
              "A pig in a garden",
              "A boat on the sea",
              "A cat in a kitchen",
              "A bird on a page"
            ],
            "a": 0
          }
        ]
      }
    ]
  },
  {
    "after": 20,
    "from": 16,
    "to": 20,
    "level": "A2",
    "passages": [
      {
        "id": "a2c20p1",
        "title": "Cleaning our street",
        "text": "Our street has a problem with rubbish and noise. The local organization asked the public for help, and the response was excellent: nearly fifty people came on the first day, which is not normal for a Saturday morning. A police officer gave us permission to use the parking area near the palace as a meeting point. We had a poster with a clear pattern and a plastic bag for each person. The purpose was not to hurt anybody, but to prevent more pollution in the river. One man was rather rude at the beginning, and he refused to remove his old oven from the street. Later he changed his position and helped us pull it onto a lorry. The quality of the air in our area is an important matter, and the quantity of cars is the main reason. The narrow road through the nature park was noisy, and normally there was nowhere to stop. I did not notice any oil on the ground, and neither of the two drivers was nervous. None of them had a nut or a novel in the car, but one offered me an option: an ordinary room in a small hotel. The owner of the pub has a new program, and he promises to perform there.",
        "qs": [
          {
            "q": "How many people came on the first day?",
            "opts": [
              "Nearly five",
              "Nearly fifty",
              "About a hundred",
              "Nobody"
            ],
            "a": 1
          },
          {
            "q": "Who gave them permission to use the parking area?",
            "opts": [
              "A police officer",
              "The president",
              "A professor",
              "The owner of the palace"
            ],
            "a": 0
          },
          {
            "q": "What is the main reason for the bad air in the area?",
            "opts": [
              "The river",
              "The noise",
              "The quantity of cars",
              "The oven"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "a2c20p2",
        "title": "My sister in the lab",
        "text": "My sister is a physics professor at a national university, and she works in a lab with a printer, a network of computers and a lot of plastic equipment. Her research is about the ocean and the climate: she wants to predict how the heat will rise in the next century, and her recent paper was published in a professional magazine. She has a patient personality and a polite manner, and she never refuses a question from a student. Last week she received a prize for her progress, and the president of the university came to the meeting. She says the best opportunity for a young researcher is to work with a good team and to record every result. She keeps a photo of her pet in her pocket and a small poster of a planet on the wall of her office.",
        "qs": [
          {
            "q": "What does her research try to predict?",
            "opts": [
              "How the heat will rise",
              "How the river will flow",
              "How many cars will come",
              "How the price will change"
            ],
            "a": 0
          },
          {
            "q": "Where was her recent paper published?",
            "opts": [
              "In a professional magazine",
              "In a school book",
              "In a local newspaper",
              "On the internet"
            ],
            "a": 0
          },
          {
            "q": "What does she keep in her pocket?",
            "opts": [
              "A prize",
              "A printer",
              "A photo of her pet",
              "A poster"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "a2c20p3",
        "title": "A Sunday race",
        "text": "On Sunday I ran a race along the coast road, and the route was about ten kilometres. I am not a fast runner, and my neck and my shoulder hurt after the first hour, but the noise of the crowd helped me. Each runner had a number on the shirt, and a medical team was ready at the side of the road. I did not win a prize, but I finished in a normal time for my age, and I was pleased with that. The weather was safe and the air was clear. After the race we sat on the platform of the small station and had water. A pilot from the local club told us a funny story about his first flight, and everybody laughed. I realized that the point is not to be professional, but to enjoy the day.",
        "qs": [
          {
            "q": "How long was the route?",
            "opts": [
              "About ten kilometres",
              "About five kilometres",
              "About twenty kilometres",
              "One kilometre"
            ],
            "a": 0
          },
          {
            "q": "What hurt after the first hour?",
            "opts": [
              "His knee",
              "His head",
              "His back",
              "His neck and shoulder"
            ],
            "a": 3
          },
          {
            "q": "Who told a funny story after the race?",
            "opts": [
              "A professor",
              "A pilot",
              "A police officer",
              "A runner"
            ],
            "a": 1
          }
        ]
      }
    ]
  },
  {
    "after": 20,
    "from": 16,
    "to": 20,
    "level": "B1",
    "passages": [
      {
        "id": "b1c20p1",
        "title": "An interview at a studio",
        "text": "I had an interview last week at a studio in the southern part of the city. The advertisement required a qualification in software design, and I was proud to be one of six qualified people on the list. The manager asked about my previous work, and I showed a sample of my production work on a tablet. The staff were friendly, and the atmosphere was relaxed and almost romantic: a statue in the garden and a shelf of old books in the corner. The salary is good, but the job has real responsibility, and the pressure in the last week of a project is strong. They told me they would make a recommendation on Friday, and I must admit that I am slightly nervous. The interview was also a test of my safety knowledge: I had to explain how I would revise a script, scan a page for errors, and set a clear range for the cost. The manager said the profession needs people who can prove their skills with solid numbers, and that he would not reject an honest answer.",
        "qs": [
          {
            "q": "What did the advertisement require?",
            "opts": [
              "A qualification in software design",
              "A degree in art",
              "A driving licence",
              "A recommendation letter"
            ],
            "a": 0
          },
          {
            "q": "Where is the studio?",
            "opts": [
              "Near the stadium",
              "In the southern part of the city",
              "In a remote village",
              "In the north"
            ],
            "a": 1
          },
          {
            "q": "When will they make a recommendation?",
            "opts": [
              "On Monday",
              "Next month",
              "On Friday",
              "In the summer"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b1c20p2",
        "title": "A rugby match",
        "text": "On Saturday we went to a rugby match at the stadium in the north. The queue at the gate was long, and the security staff checked every bag. Our team is not the strongest, and the match was rough, but the crowd was in a good mood. A player from the other side made a sharp turn and scored, and the reaction of our fans was silent for a moment. In the second half our team found the strength to fight back, and the sight of the ball in the air was wonderful. After the match we sat on the sand near the river and ate a slice of spicy pizza from a small van. The ticket was cheap, and the whole day was a good reminder that sport is a resource for the spirit. The row between two fans was silly, and a stranger helped the staff to keep them apart. The club made a small profit that day, and the money will help the young team to rent a better field and buy a new rope and a set of sticks.",
        "qs": [
          {
            "q": "What was long at the gate?",
            "opts": [
              "The queue",
              "The rope",
              "The match",
              "The script"
            ],
            "a": 0
          },
          {
            "q": "What did they eat after the match?",
            "opts": [
              "A bowl of soup",
              "A slice of spicy pizza",
              "A piece of cake",
              "Nothing"
            ],
            "a": 1
          },
          {
            "q": "Where did they sit after the match?",
            "opts": [
              "In the stadium",
              "In a studio",
              "On the sand near the river",
              "On a shelf"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b1c20p3",
        "title": "A letter from my relative",
        "text": "My relative in the south is a retired teacher, and she writes a letter to me every month. She was a primary teacher for thirty years, and she still prays for her old students. She says the standard of education in her town has changed, and that the secondary school needs a proper library and a reliable internet connection. In her last letter she quoted a line from a poem and asked me to reflect on it. She has a rare ability to remain calm, and her words always remind me of my responsibility. She does not want to quit: she works without pay to teach children in a remote village, and she is proud of the progress of every single one of them. She writes about the poverty of the region, and she says a renewable project could give the village a reliable source of power. Her sister, who works as a servant in a big house, sends a small receipt every month, and she regularly asks her to revise the spending of the family. She has great respect for the local priest, and she prays for the prince and the princess on every royal occasion. The printing of her little book was a small success, and her prediction about the seed and the soil was right. She does not pretend to be a scientific expert, and she is rarely wrong about the people she describes.",
        "qs": [
          {
            "q": "What was the relative's job?",
            "opts": [
              "A primary teacher",
              "A sailor",
              "A producer",
              "A priest"
            ],
            "a": 0
          },
          {
            "q": "What does the secondary school need?",
            "opts": [
              "A new stadium",
              "A proper library and a reliable internet connection",
              "A bigger statue",
              "A printing machine"
            ],
            "a": 1
          },
          {
            "q": "What does she do in a remote village?",
            "opts": [
              "She sells books",
              "She works in a factory",
              "She writes a novel",
              "She volunteers to teach children"
            ],
            "a": 3
          }
        ]
      }
    ]
  },
  {
    "after": 20,
    "from": 16,
    "to": 20,
    "level": "B2",
    "passages": [
      {
        "id": "b2c20p1",
        "title": "A rescue in the tunnel",
        "text": "The rescue team reached the tunnel two hours after the collapse. A senior specialist from the urban zone had to make a quick decision: the roof was not safe, and a second slide was a real threat. The workers were inside a narrow passage, and the air was thick with dust. The team used a steel support and a rubber pipe to send water and vitamin drinks to the group. One worker was unconscious when they found him, and a doctor had to perform emergency surgery in a temporary tent. The rescue was a significant victory, and the residents of the district met the team with tears of relief. The chief of the town made a short remark: the wealth of a town is not its buildings, but the will of its people to help. The investigation will reveal the root of the problem.",
        "qs": [
          {
            "q": "How long after the collapse did the team arrive?",
            "opts": [
              "Two hours",
              "Ten minutes",
              "A day",
              "Three days"
            ],
            "a": 0
          },
          {
            "q": "What did the team use to send water?",
            "opts": [
              "A tank and a hose",
              "A steel support and a rubber pipe",
              "A satellite dish",
              "A truck"
            ],
            "a": 1
          },
          {
            "q": "What did the mayor say the wealth of a town is?",
            "opts": [
              "Its buildings",
              "Its tunnels",
              "The willingness of its people to help",
              "Its shops"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b2c20p2",
        "title": "A new satellite",
        "text": "The new satellite is designed to monitor the tropical zone of the planet. Its instruments are sensitive enough to detect a slight change in the temperature of the ocean, and the data will help specialists to follow the movement of a species that is under threat. The project is sponsored by several institutes, and the selection of the images is published every week on a virtual platform. The scale of the operation is vast, and the sequence of the launch is strict: one mistake, and the whole mission is lost. The team must not rush. A stable connection via a small dish allows the engineers to check the status of each part, and they can transfer the data to a central studio. The trust between the members is vital, and the tone of every meeting is calm.",
        "qs": [
          {
            "q": "What is the satellite designed to monitor?",
            "opts": [
              "The tropical zone",
              "The polar ice",
              "The moon",
              "A single species"
            ],
            "a": 0
          },
          {
            "q": "How often are the images published?",
            "opts": [
              "Every day",
              "Every week",
              "Every month",
              "Once a year"
            ],
            "a": 1
          },
          {
            "q": "What does the writer say is vital?",
            "opts": [
              "The size of the dish",
              "The number of institutes",
              "The trust between the members",
              "The speed of the launch"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "b2c20p3",
        "title": "A difficult season",
        "text": "My brother had a tough season in the league. A severe injury to his shoulder kept him out for three months, and the therapy was slow and painful. He had to resist the urge to return too early, and he had to accept a temporary place on the seat. His reputation was at risk, and he was shocked by some of the remarks in the press. Nevertheless, he kept a steady routine: a strict diet, a daily session in the gym, and a clear resolve to fight for his place. He did not complain, and he did not seek sympathy. He has a sincere wish to satisfy the coach, and the reward came in the last match: a shot from the edge of the area, and the whole stadium stood up. His self-belief was back, and the silence of the critics was sweet. A representative of the rural sector explained the requirement for a secure shelter, and the saving scheme will help the village to retain its water reserve. The rhythm of the music made a child scream with joy, and the revolution was a shallow shadow of the past. I could not get rid of the shade on the wall, so we decided to settle the matter and resort to a simple answer.",
        "qs": [
          {
            "q": "What injury did the brother have?",
            "opts": [
              "A shoulder injury",
              "A knee injury",
              "A head injury",
              "A back injury"
            ],
            "a": 0
          },
          {
            "q": "What did he have to resist?",
            "opts": [
              "The press",
              "The urge to return too early",
              "His coach",
              "The diet"
            ],
            "a": 1
          },
          {
            "q": "What happened in the last match?",
            "opts": [
              "He was injured again",
              "He left the team",
              "He scored a shot from the edge of the area",
              "He argued with the coach"
            ],
            "a": 2
          }
        ]
      }
    ]
  },
  {
    "after": 25,
    "from": 21,
    "to": 25,
    "level": "A1",
    "passages": [
      {
        "id": "a1c25p1",
        "title": "A trip to the village",
        "text": "Last summer my uncle and I took a trip to a small village in the south. We went by train, and the ticket was cheap because we went on a Tuesday, not at the weekend. The weather was sunny and warm, and there was no rain. We stayed with my aunt, and every morning we walked through the trees to the river. My uncle is tall and strong, and he is a good tourist: he speaks to every visitor and asks about the village. On Thursday we visited a small theatre and watched a show with a singer and a dancer. I could not understand every word, but the sound was beautiful. In the evening we sat at a table outside and had soup with vegetables and a glass of tea. It was a special week, and I had a good sleep.",
        "qs": [
          {
            "q": "How did they travel to the village?",
            "opts": [
              "By bus",
              "By train",
              "By taxi",
              "By plane"
            ],
            "a": 1
          },
          {
            "q": "Why was the ticket cheap?",
            "opts": [
              "They went on a Tuesday",
              "They were students",
              "The train was slow",
              "They bought it online"
            ],
            "a": 0
          },
          {
            "q": "What did they watch at the theatre?",
            "opts": [
              "A film",
              "A football match",
              "A show with a singer and a band",
              "A dance class"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "a1c25p2",
        "title": "My sister the student",
        "text": "My sister is a student at a university in the west of the country, and she is very good at her subject. She works every day, but she is also on the tennis team, and she swims twice a week in the pool. Her skill is language: she can spell every word of her text and her spelling is very good. She writes a short statement for each topic and sends it to her teacher by email. Last Wednesday she had a test and she was tired, but the result was good. She says the answer is a small thing: sleep eight hours and start early. In spring she wants to visit us for a week and stay until the end of the month. I am sure she will win a place in a good job soon.",
        "qs": [
          {
            "q": "What is her skill?",
            "opts": [
              "Cooking",
              "Language and spelling",
              "Painting",
              "Driving"
            ],
            "a": 1
          },
          {
            "q": "How often does she swim?",
            "opts": [
              "Every day",
              "Once a month",
              "Twice a week",
              "Never"
            ],
            "a": 2
          },
          {
            "q": "What does she say the answer is?",
            "opts": [
              "Sleep eight hours and start early",
              "Study all night",
              "Ask a friend",
              "Read only the title"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "a1c25p3",
        "title": "A cold winter weekend",
        "text": "In winter the town is cold, and last Sunday it was terrible: the traffic was slow, and the snow was on every street and every tree. I got up late, put on a sweater and a t-shirt, and made a hot soup for lunch. Then I washed the dishes, turned on the television and watched a programme about a teenager who wants to be a singer. My father came in with a bag from the supermarket: a tomato, some sugar, a vegetable or two and a bottle of wine for the evening. We talked for an hour about the weather and the price of a ticket to the city. He is sixty now, and he is often tired, but he is a useful person to ask about anything. I thanked him and went upstairs to my room. I usually sleep early on a Sunday, and that night I did.",
        "qs": [
          {
            "q": "What was the weather like last Sunday?",
            "opts": [
              "Hot and sunny",
              "Cold with snow",
              "Rainy and warm",
              "Windy and dry"
            ],
            "a": 1
          },
          {
            "q": "What did the father bring from the supermarket?",
            "opts": [
              "Bread and milk",
              "A pizza and a cake",
              "Only water",
              "A tomato, sugar, vegetables and a bottle of wine"
            ],
            "a": 3
          },
          {
            "q": "How old is the father?",
            "opts": [
              "Sixteen",
              "Sixty",
              "Thirty",
              "Seventy"
            ],
            "a": 1
          }
        ]
      }
    ]
  },
  {
    "after": 25,
    "from": 21,
    "to": 26,
    "level": "A2",
    "passages": [
      {
        "id": "a2c25p1",
        "title": "A better salary",
        "text": "Last month my brother got a better salary, and he decided to save a part of it every month. He works for a transport company as a trainer, and his schedule is very regular: he starts at eight, he has a short break at twelve, and he finishes at five. His secretary sends him a message with the list of tasks for the next day. He is a serious man, and he does not like stress, so he plans his week on a tablet. At the weekend he washes his van, cleans his room and watches a soccer match on the screen. He says the secret of a good life is a simple one: keep your word, be polite to the people you serve, and do not spend more than you earn. He works as a user of a new system in the sales office, and his target is a single figure for the season: he must reach the top of the score sheet or win the prize for the best service. The training was short and the teaching was clear, so he did not seem worried. Secondly, he keeps a wooden box on his desk for the stamps and a small tool for the computer. He shall have a separate seat near the window by the end of the month.",
        "qs": [
          {
            "q": "What does he do with part of his salary?",
            "opts": [
              "He saves it",
              "He spends it on a van",
              "He gives it to his secretary",
              "He buys a tablet"
            ],
            "a": 0
          },
          {
            "q": "What is his job?",
            "opts": [
              "A driver",
              "A trainer",
              "A secretary",
              "A soldier"
            ],
            "a": 1
          },
          {
            "q": "What does he say is the secret of a good life?",
            "opts": [
              "Work every weekend",
              "Buy a new van",
              "Keep your word and do not spend more than you earn",
              "Change your job often"
            ],
            "a": 2
          }
        ]
      },
      {
        "id": "a2c25p2",
        "title": "A wedding in the valley",
        "text": "Last June we went to a wedding in a small village in the valley. The whole village came: several people cooked a sauce with meat, and there was a sweet cake on a long table in the square. A group played traditional music, and a singer with a beautiful voice played for two hours. The woman had a silver dress, and the man gave a short speech. My uncle, who is a soldier, came in his uniform, and my cousin, who works in tourism, took photos for the website of the hotel. In the evening the sky was full of stars, and the wind was soft and warm. I felt a strong sense of tradition and support, and I knew why my parents always say that a wedding is a whole society in one room. The children played with a toy truck near the tower, and a spider on a wooden spoon made them shout with surprise. A traveller from a wide, wild valley told a story about a storm at sea, and his voice made everybody smile. Such a night was typical of the village, and it was a good source of a story for the next winter.",
        "qs": [
          {
            "q": "Where was the wedding?",
            "opts": [
              "In a small village in the valley",
              "In the city centre",
              "At a hotel near the sea",
              "In a palace"
            ],
            "a": 0
          },
          {
            "q": "What did the man do?",
            "opts": [
              "He gave a short speech",
              "He sang for two hours",
              "He cooked the meat",
              "He took the photos"
            ],
            "a": 0
          },
          {
            "q": "Who came in his uniform?",
            "opts": [
              "His cousin the student",
              "The singer",
              "The bride",
              "His uncle the soldier"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "a2c25p3",
        "title": "A strange week",
        "text": "It was a strange week. On Monday my smartphone stopped working, and I could not find my keys or my money anywhere. I had to use a public phone near the underground station, and the voice on the other side was very weak. On Tuesday a thief took a bicycle from the stair of our building, and the police asked us for a description. On Wednesday I had a bad stomach and a high temperature, so I stayed in bed with a towel on my head. Fortunately, by Thursday the situation was better: I found my keys in the pocket of my winter suit, and my sister helped me to solve the problem with the phone. On Friday I took a long walk by the river and put a stone into the water. The whole week was unusual, but nobody was really unhappy. I had a small cut on my skin and a thick sock on my foot, and I could not shut the door of the truck. The smoke from a fire somewhere in the street made my eyes wet. My sister is a teenage student of technology, and she has a specific strategy: she takes a photo of each room and makes a survey of the things in it. Her suggestion was simple: keep a sheet of paper in the pocket and write a sign on each box. She did not succeed at first, and she was surprised by the trouble, but she did not give up.",
        "qs": [
          {
            "q": "What stopped working on Monday?",
            "opts": [
              "His smartphone",
              "His watch",
              "His laptop",
              "His car"
            ],
            "a": 0
          },
          {
            "q": "What was stolen from the stair?",
            "opts": [
              "A stone",
              "A bicycle",
              "A towel",
              "A suit"
            ],
            "a": 1
          },
          {
            "q": "Where did he find his keys?",
            "opts": [
              "Under the bed",
              "At the station",
              "In the pocket of his winter suit",
              "In the water"
            ],
            "a": 2
          }
        ]
      }
    ]
  },
  {
    "level": "A1",
    "after": 28,
    "from": 26,
    "to": 28,
    "passages": [
      {
        "id": "a1tailp1",
        "title": "My cousin the writer",
        "text": "My young cousin is a writer. She writes about the world, and she works with a woman from another country. They write together every day and they think about every word. Yesterday she told me she needs more time, and tomorrow she will tell me again. I said yes, because I know she can do it. Sometimes her work is wrong, and then she puts it away and starts again. She is never sad for long. She should take a break, but she only wants to write.",
        "qs": [
          {
            "q": "What does the writer write about?",
            "opts": [
              "The world",
              "Her family",
              "A small shop",
              "Her school"
            ],
            "a": 0
          },
          {
            "q": "What does she do when her work is wrong?",
            "opts": [
              "She puts it away and starts again",
              "She asks her sister for money",
              "She stops writing for a year",
              "She reads a new book"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "a1tailp2",
        "title": "A lot of words",
        "text": "Last year my sister was a worker in a small shop, and now she is a writer too. She has a lot of words in her first book, and she writes about a yellow bird near her window. She is still young, and she wants more from her work. Today she is not well, so she must stay at home and have a break. Tomorrow she will write again, and next week she will put the last part in her book. I think she can do anything she wants. She can tell you the year of every word in it, and she knows all of them. She writes to her reader, and she never uses a word that is wrong.",
        "qs": [
          {
            "q": "What colour is the bird near her window?",
            "opts": [
              "Yellow",
              "Black",
              "White",
              "Brown"
            ],
            "a": 0
          },
          {
            "q": "Why must she stay at home today?",
            "opts": [
              "She is not well",
              "The shop is closed",
              "She has no book",
              "The bird is ill"
            ],
            "a": 0
          }
        ]
      }
    ]
  },
  {
    "level": "B1",
    "after": 23,
    "from": 21,
    "to": 23,
    "passages": [
      {
        "id": "b1tailp1",
        "title": "The volunteer",
        "text": "The young volunteer works in a western town. Her job is to update the list of people who need a supply of food, and to warn them about the cold. The work is not valuable in money, but she says it is worth a lot to her. Last winter she had a sudden problem: a tiny cut on her toe was a real symptom, and she was unable to walk for a week. The treatment was simple, and she had to switch to a warmer tent. She was upset, though she did not suffer for long. Therefore she now tends to check every small thing twice. Each box holds a tin of food, and the wool is warm. She is surely the most used volunteer in the yard. The victim of the cold had a tight throat, and the nurse had it written in the book. The unemployed youth in the town have a supporter too, and they wonder whether the supply will survive the winter. The total value is small, but it is not unnecessary.",
        "qs": [
          {
            "q": "What does the volunteer warn people about?",
            "opts": [
              "The cold",
              "The tax",
              "The traffic",
              "The food price"
            ],
            "a": 0
          },
          {
            "q": "What happened to her toe?",
            "opts": [
              "A tiny cut became a real symptom",
              "She broke it in the tent",
              "She lost a nail",
              "Nothing happened to it"
            ],
            "a": 0
          }
        ]
      },
      {
        "id": "b1tailp2",
        "title": "Her talk",
        "text": "The theme of her talk is the truth about unemployment in the trade union. She is a talented speaker, and her summary is clear: the total number of jobs is falling, and it is unfair to say the youth are the problem. She has a technical way of explaining a theory, and she uses a translation of a technical report as an example. Some viewers say her technique is a trick, but she is unlikely to change it. \"Whatever happens, we must not waste the chance,\" she says. \"Unless we vote, nothing will change.\" Her warning is simple, and it is within the law.",
        "qs": [
          {
            "q": "What is the theme of her talk?",
            "opts": [
              "The truth about unemployment",
              "A new technical report",
              "The price of wool",
              "A western town"
            ],
            "a": 0
          },
          {
            "q": "What does she say people must not do?",
            "opts": [
              "Waste the chance",
              "Vote for the union",
              "Change the law",
              "Read the report"
            ],
            "a": 0
          }
        ]
      }
    ]
  },
  {
    "after": 25,
    "from": 21,
    "to": 25,
    "level": "B2",
    "passages": [
      {
        "id": "b2bc5p1",
        "title": "التقديم على الشغل + الشركة والأرقام",
        "text": "The company opened its hiring in March and every applicant sent a short letter before the deadline. They wanted a skilled worker, not a famous one, because a good recruit learns the language of the office in a month. The workforce is young, and the workplace has a small kitchen and a garden. A new badge is printed for every person, and the placement of the desk follows the membership of the team. The investor looked at the asset list before he signed. The revenue of the last year was good, but inflation made every cost higher, and the mortgage on the building took the rest. Trading stopped for a week in March. The margin is small, and any bill that can exceed it is an excessive risk, so the board checks the equivalent of one month of sales before it decides.",
        "qs": [
          {
            "q": "What did every applicant send?",
            "opts": [
              "A short letter",
              "A photo",
              "A form only",
              "A phone call"
            ],
            "a": 0
          },
          {
            "q": "What did the investor look at first?",
            "opts": [
              "The asset list",
              "The building",
              "The staff",
              "The tax"
            ],
            "a": 0
          },
          {
            "q": "How long does a good recruit need to learn the language of the office?",
            "opts": [
              "A week",
              "A year",
              "Two days",
              "A month"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc5p2",
        "title": "المدينة والبناء + ورق واتهامات",
        "text": "The plan will restore the old harbor and rebuild the terminal before the summer. The infrastructure of the lane behind the market is older than the framework of the new buildings, and the installation of new pipes will take a month. A monument near the shore will stay where it is, and the stone wall along the water will be repaired with the same material. The contract needs a signature on every page to be valid, and one exception is written in the terms: a verbal promise does not count. The lawyer says the case is not a conspiracy; it is a bias that nobody wrote down. A racist comment in the office is not a crime, but it can exclude a person from the team, and a racial joke in a meeting is still a racial joke.",
        "qs": [
          {
            "q": "What will be rebuilt before the summer?",
            "opts": [
              "The terminal",
              "The market",
              "The school",
              "The monument"
            ],
            "a": 0
          },
          {
            "q": "Where does the contract need a signature?",
            "opts": [
              "On every page",
              "On the last page only",
              "In the terms",
              "Nowhere"
            ],
            "a": 0
          },
          {
            "q": "How long will the installation of new pipes take?",
            "opts": [
              "A week",
              "A year",
              "Two days",
              "A month"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc5p3",
        "title": "الجدل + التقديم على الشغل",
        "text": "The forum on the website became a place of disagreement, and an observer wrote that the whole controversy was about a hidden number. A controversial claim needs more than a rumour. A genuine answer is worth more than a visible one, and a fake smile is easy to spot on camera. The company opened its hiring in March and every applicant sent a short letter before the deadline. They wanted a skilled worker, not a famous one, because a good recruit learns the language of the office in a month. The workforce is young, and the workplace has a small kitchen and a garden. A new badge is printed for every person, and the placement of the desk follows the membership of the team.",
        "qs": [
          {
            "q": "What did the forum become?",
            "opts": [
              "A place of disagreement",
              "A news page",
              "A shop",
              "A library"
            ],
            "a": 0
          },
          {
            "q": "What did every applicant send?",
            "opts": [
              "A short letter",
              "A photo",
              "A form only",
              "A phone call"
            ],
            "a": 0
          },
          {
            "q": "What was the controversy about?",
            "opts": [
              "A photo",
              "A film",
              "A slogan",
              "A hidden number"
            ],
            "a": 3
          }
        ]
      }
    ]
  },
  {
    "after": 30,
    "from": 26,
    "to": 30,
    "level": "B2",
    "passages": [
      {
        "id": "b2bc10p1",
        "title": "على المكتب + الأرقام والدراسة",
        "text": "Every morning I open the same program and click the same icon. The input comes from a phone, and the format of the file has to be right before I insert it into the database. One bug in the old version could delete a whole index, so I keep an attachment of every report in a second folder. The safe mode of the program saves a copy before anything changes. An analyst who measures accurately will tell you that accuracy is not the same as truth. We chose a random group, and the variation between the two halves was small. From these numbers we can derive one conclusion and infer another, but the probability of error stays the same, and the results were consistently the same in three cities.",
        "qs": [
          {
            "q": "Where does the input come from?",
            "opts": [
              "A phone",
              "A printer",
              "The database",
              "An index"
            ],
            "a": 0
          },
          {
            "q": "What is not the same as truth?",
            "opts": [
              "Accuracy",
              "Variation",
              "Probability",
              "The group"
            ],
            "a": 0
          },
          {
            "q": "What could one bug do?",
            "opts": [
              "Change the format",
              "Stop the phone",
              "Open a folder",
              "Delete a whole index"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc10p2",
        "title": "الأمراض المزمنة + في الجنينة",
        "text": "Obesity is not a question of will. Good nutrition with enough protein is cheaper than any treatment, but the immune system answers a bad diet with a disorder nobody expects. Anxiety and addiction often arrive together, and depression and diabetes follow. The body keeps the bill. A palm tree in the garden, a rose by the door, and a jar of honey from the village: that is the whole list of what my grandmother kept. A wolf was seen near the hill last winter, a rat lives under the sink, and a worm in the soil is a good sign. She grows every herb she cooks with, and the spice she buys once a year.",
        "qs": [
          {
            "q": "What is cheaper than any treatment?",
            "opts": [
              "Good nutrition",
              "A pill",
              "A therapist",
              "The clinic"
            ],
            "a": 0
          },
          {
            "q": "Where is the rose?",
            "opts": [
              "By the door",
              "In the garden",
              "Under the sink",
              "Near the hill"
            ],
            "a": 0
          },
          {
            "q": "Which two things often arrive together?",
            "opts": [
              "Obesity and protein",
              "Diabetes and nutrition",
              "Depression and the immune system",
              "Anxiety and addiction"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc10p3",
        "title": "في الورشة + على المكتب",
        "text": "To classify a word you have to clarify what it means first, and to distinguish two ideas you need an example of each. A comprehensive answer is not always a long one. The workshop on Friday gives every student a kit and a prompt, and a peer reads the first draft. Every morning I open the same program and click the same icon. The input comes from a phone, and the format of the file has to be right before I insert it into the database. One bug in the old version could delete a whole index, so I keep an attachment of every report in a second folder. The safe mode of the program saves a copy before anything changes.",
        "qs": [
          {
            "q": "What do you need to distinguish two ideas?",
            "opts": [
              "An example of each",
              "A dictionary",
              "A long answer",
              "A peer"
            ],
            "a": 0
          },
          {
            "q": "Where does the input come from?",
            "opts": [
              "A phone",
              "A printer",
              "The database",
              "An index"
            ],
            "a": 0
          },
          {
            "q": "When is the workshop?",
            "opts": [
              "On Sunday",
              "In December",
              "Every day",
              "On Friday"
            ],
            "a": 3
          }
        ]
      }
    ]
  },
  {
    "after": 35,
    "from": 31,
    "to": 35,
    "level": "B2",
    "passages": [
      {
        "id": "b2bc15p1",
        "title": "الهجرة واللجوء + كلمة وحشة",
        "text": "Immigration from the south doubled in ten years, and every refugee in the camp waits for a hearing. A settler who came in 1948 lives beside an inhabitant whose family never left, and the old colony became a country with a flag. The school is the first place where the two groups integrate, and the diversity of the class is the most normal thing in it: an ethnic name changes nothing in the register. The participation of the parents in the first meeting was the only sign that anything had changed. The comment was nasty, and the joke after it was hilarious, which made it worse. She was furious, and he was eager to explain, desperately trying to be kind. The disappointment in her face was worse than the news, and the silence discouraged him more than any argument. It is easy to disappoint a person who trusts you, and a report like that can terrify a young team.",
        "qs": [
          {
            "q": "What doubled in ten years?",
            "opts": [
              "Immigration from the south",
              "The number of schools",
              "The camp",
              "The register"
            ],
            "a": 0
          },
          {
            "q": "What made the comment worse?",
            "opts": [
              "The joke after it",
              "The silence",
              "The report",
              "The argument"
            ],
            "a": 0
          },
          {
            "q": "When did the settler come?",
            "opts": [
              "In 1998",
              "In 2004",
              "In 1974",
              "In 1948"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc15p2",
        "title": "حكاية الجد + الكتاب والمسرح",
        "text": "Her ancestor came from a village that no longer exists, and the word alien in his papers meant something else then. The whole story is altogether amusing now: a man who could not read an arrow on a sign, and an artwork of his own that hung in a shop for forty years. What is astonishing is that he was athletic at seventy. The book about the bombing was written by a commander who could not name the civilization he destroyed. A comedian and a comic writer made a show of it, and the composer of the music said the piece would comprise three parts. To chop the story into scenes is easy; to live with the certainty of what happened is not.",
        "qs": [
          {
            "q": "Where did her ancestor come from?",
            "opts": [
              "A village that no longer exists",
              "The city",
              "The coast",
              "A farm"
            ],
            "a": 0
          },
          {
            "q": "Who wrote the book about the bombing?",
            "opts": [
              "A commander",
              "A comedian",
              "A composer",
              "A writer"
            ],
            "a": 0
          },
          {
            "q": "How long did his artwork hang in a shop?",
            "opts": [
              "Ten years",
              "A year",
              "Four years",
              "Forty years"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc15p3",
        "title": "قبل القطر + الهجرة واللجوء",
        "text": "The train will depart at six, and the plan is dependent on one bus. The destruction of the old market was the beginning of a long argument. He will devote two years to it with a determination that is distinct from stubbornness. Two people can differ and still be friends; a distant cousin is not a stranger, and noise should not distract you from either. Immigration from the south doubled in ten years, and every refugee in the camp waits for a hearing. A settler who came in 1948 lives beside an inhabitant whose family never left, and the old colony became a country with a flag. The school is the first place where the two groups integrate, and the diversity of the class is the most normal thing in it: an ethnic name changes nothing in the register. The participation of the parents in the first meeting was the only sign that anything had changed.",
        "qs": [
          {
            "q": "When will the train depart?",
            "opts": [
              "At six",
              "At five",
              "At nine",
              "At noon"
            ],
            "a": 0
          },
          {
            "q": "What doubled in ten years?",
            "opts": [
              "Immigration from the south",
              "The number of schools",
              "The camp",
              "The register"
            ],
            "a": 0
          },
          {
            "q": "What was the beginning of a long argument?",
            "opts": [
              "The bus",
              "The train",
              "The plan",
              "The destruction of the old market"
            ],
            "a": 3
          }
        ]
      }
    ]
  },
  {
    "after": 40,
    "from": 36,
    "to": 40,
    "level": "B2",
    "passages": [
      {
        "id": "b2bc20p1",
        "title": "قبل الاختبار + توقعات السوق",
        "text": "Please do not disturb the class during the test. The duration of the dive was forty seconds, and the water was so dull that a dot of colour on the surface was easy to see. A diverse team is more dynamic than a dominant one, and the economics of the project changed dramatically in a year. He firmly believes the forecast, and a follower of his channel believes it twice. A fool with a loud voice is not a leader. The foundation of the house was formerly a shop, and only a fraction of it is fortunate enough to have a garden. The flavor of the bread is the only thing that has not changed.",
        "qs": [
          {
            "q": "How long was the dive?",
            "opts": [
              "Forty seconds",
              "Four minutes",
              "A minute",
              "Ten seconds"
            ],
            "a": 0
          },
          {
            "q": "Who believes the forecast twice?",
            "opts": [
              "A follower of his channel",
              "He himself",
              "The fool",
              "The leader"
            ],
            "a": 0
          },
          {
            "q": "Which team is more dynamic?",
            "opts": [
              "A dominant one",
              "A small one",
              "An old one",
              "A diverse one"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc20p2",
        "title": "قصة المدينة + المصنع والماراثون",
        "text": "The historian stood on his hip, hung the map on a hook, and said the goodness of a city is greatly overrated. Hence the argument about the old market, and hopefully a better plan. The illusion of agreement was the real problem, and the implication was clear to everyone in the room. The factory began to manufacture parts for a marathon in the spring, and the manufacturing line was old. His mate, a mechanic, said the mechanical problem was a small mechanism that nobody could see. They had to invade the storeroom to find it, and the invasion took ten minutes.",
        "qs": [
          {
            "q": "What did the historian hook on the wall?",
            "opts": [
              "The map",
              "His hip",
              "The plan",
              "A photo"
            ],
            "a": 0
          },
          {
            "q": "What did the factory begin to manufacture?",
            "opts": [
              "Parts for a marathon",
              "Cars",
              "Mechanisms",
              "Storerooms"
            ],
            "a": 0
          },
          {
            "q": "What is greatly overrated?",
            "opts": [
              "The map",
              "The market",
              "The agreement",
              "The goodness of a city"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc20p3",
        "title": "الكاتب + قبل الاختبار",
        "text": "A nickel is worth nothing until you have none. The novelist says the obstacle is not the plot but the occupation: he worked nights for years. Nowadays the old opera house is occupied by a market, and the ongoing repairs are the only sign of change. He stays optimistic. Please do not disturb the class during the test. The duration of the dive was forty seconds, and the water was so dull that a dot of colour on the surface was easy to see. A diverse team is more dynamic than a dominant one, and the economics of the project changed dramatically in a year.",
        "qs": [
          {
            "q": "What is the obstacle, according to the novelist?",
            "opts": [
              "The occupation",
              "The plot",
              "The market",
              "The repairs"
            ],
            "a": 0
          },
          {
            "q": "How long was the dive?",
            "opts": [
              "Forty seconds",
              "Four minutes",
              "A minute",
              "Ten seconds"
            ],
            "a": 0
          },
          {
            "q": "What occupies the old opera house nowadays?",
            "opts": [
              "A theatre",
              "A school",
              "Nothing",
              "A market"
            ],
            "a": 3
          }
        ]
      }
    ]
  },
  {
    "after": 45,
    "from": 41,
    "to": 45,
    "level": "B2",
    "passages": [
      {
        "id": "b2bc25p1",
        "title": "الاستعراض + ورق النادي",
        "text": "The orchestra played in the parade in a black outfit, and the packet of tickets was sold overnight. An outstanding player had to overcome a parallel problem: his part-time job at the same hour. Patience is the only skill a conductor cannot teach. The referee signed the registration form and felt relieved. A remarkable resolution followed: the club would reinforce the fence and hold the games. He sent a résumé of two pages for the part-time job there, which was ridiculous and risky at the same time.",
        "qs": [
          {
            "q": "What colour was the outfit?",
            "opts": [
              "Black",
              "White",
              "Red",
              "Blue"
            ],
            "a": 0
          },
          {
            "q": "Who signed the registration form?",
            "opts": [
              "The referee",
              "The coach",
              "The player",
              "The club"
            ],
            "a": 0
          },
          {
            "q": "When was the packet of tickets sold?",
            "opts": [
              "In a week",
              "In a month",
              "At the door",
              "Overnight"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc25p2",
        "title": "مباراة الجمهور + الدورة",
        "text": "The club began to specialize in one position and to specify every move, which was spectacular for the spectator but not for the coach. He could only speculate, and the speculation filled the stands. One bad pass and the water would spill, in spite of the plan, and spoil the evening. He checked the timeline thoroughly, thumb on the phone, because the timing of the tournament mattered. You could trace the old tragedy in the tragic story of the club, and that trait was hard to lose.",
        "qs": [
          {
            "q": "What did the club begin to specialize in?",
            "opts": [
              "One position",
              "Two positions",
              "Defence",
              "Attack"
            ],
            "a": 0
          },
          {
            "q": "What did he check thoroughly?",
            "opts": [
              "The timeline",
              "The phone",
              "The club",
              "The story"
            ],
            "a": 0
          },
          {
            "q": "What filled the stands?",
            "opts": [
              "Water",
              "Passes",
              "Plans",
              "Speculation"
            ],
            "a": 3
          }
        ]
      },
      {
        "id": "b2bc25p3",
        "title": "السفر + الاستعراض",
        "text": "His visa was refused, and the voting on the appeal was weekly, so he could only wander the airport and whisper to whoever would listen. The wisdom of waiting was the only thing left, and he had to withdraw before the season, with a wrist full of papers. The orchestra played in the parade in a black outfit, and the packet of tickets was sold overnight. An outstanding player had to overcome a parallel problem: his part-time job at the same hour. Patience is the only skill a conductor cannot teach.",
        "qs": [
          {
            "q": "What was refused?",
            "opts": [
              "His visa",
              "His appeal",
              "His papers",
              "His season"
            ],
            "a": 0
          },
          {
            "q": "What colour was the outfit?",
            "opts": [
              "Black",
              "White",
              "Red",
              "Blue"
            ],
            "a": 0
          },
          {
            "q": "How often was the voting on the appeal?",
            "opts": [
              "Daily",
              "Monthly",
              "Once",
              "Weekly"
            ],
            "a": 3
          }
        ]
      }
    ]
  },
{
  "after": 5,
  "from": 1,
  "to": 5,
  "level": "C1",
  "passages": [
    {
      "id": "c1c5p1",
      "title": "قضية قديمة وقرار جديد",
      "text": "The council voted to abolish the old fine, and the amendment passed after a long audit of the courts. The attorney had to authorize the payment, but the accused man on bail refused to amend his statement. The allegation against the officer was an abuse of power, and the paper chose to allege that the academy had covered it up. An adolescent student gave a statement at the assembly, and the advocate for the family asserted that the attendance record was false. The ambassador promised asylum and an assurance of safety, and the administrator was held accountable for the adoption of the new rule.",
      "qs": [
        {
          "q": "What did the amendment pass after?",
          "opts": [
            "A long audit of the courts",
            "A vote in the academy",
            "A speech by the ambassador",
            "An adoption"
          ],
          "a": 0
        },
        {
          "q": "Who refused to amend his statement?",
          "opts": [
            "The attorney",
            "The accused man on bail",
            "The adolescent student",
            "The administrator"
          ],
          "a": 1
        },
        {
          "q": "What did the advocate for the family assert?",
          "opts": [
            "That the attendance record was false",
            "That the fine was legal",
            "That the ambassador lied",
            "That the academy was closed"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c5p2",
      "title": "مستشفى ومصنع وأرقام",
      "text": "The hospital had a chronic problem in the ward, and the clinical team had to diagnose a syndrome that looked like an epidemic. A single dose of the injection gave immunity, and the surgical team treated a tumor in the liver before it could infect the blood. The toll was fatal in two cases, and the viral outbreak spread through the intensive care unit. At the same time the factory reported a fiscal loss: earnings fell, a levy hit every commodity, and the auction of its equity brought in a premium. The deficit was substantial, and the taxpayer paid for it.",
      "qs": [
        {
          "q": "What did the clinical team have to diagnose?",
          "opts": [
            "A syndrome that looked like an epidemic",
            "A broken processor",
            "A fiscal loss",
            "A tumor in the kidney"
          ],
          "a": 0
        },
        {
          "q": "Where did the tumor need treatment?",
          "opts": [
            "In the liver",
            "In the kidney",
            "In the ward",
            "In the lung"
          ],
          "a": 0
        },
        {
          "q": "What did the auction of the equity bring in?",
          "opts": [
            "A premium",
            "A levy",
            "A subsidy",
            "A dividend"
          ],
          "a": 0
        }
      ]
    }
  ]
},
{
  "after": 10,
  "from": 6,
  "to": 10,
  "level": "C1",
  "passages": [
    {
      "id": "c1c10p1",
      "title": "الخبر والكاميرا",
      "text": "The columnist wrote a commentary that the commentator had already recorded, and the correspondent sent footage from the border. The ministry refused to disclose the file, but a leak disclosed the figures anyway. A rumor about the debut spread online, and the streaming service reported a denial from the subscriber who had paid for a newsletter subscription. The nominee for the trophy said the lineup of the trio was a comeback, not a solo gig. Reportedly, the credibility of the whole story rested on one document.",
      "qs": [
        {
          "q": "What did the correspondent send?",
          "opts": [
            "Footage from the border",
            "A newsletter",
            "A trophy",
            "A denial"
          ],
          "a": 0
        },
        {
          "q": "What did the ministry refuse to do?",
          "opts": [
            "Disclose the file",
            "Record footage",
            "Send a correspondent",
            "Buy a subscription"
          ],
          "a": 0
        },
        {
          "q": "What was the comeback about?",
          "opts": [
            "The lineup of the trio",
            "The border",
            "The newsletter",
            "The trophy"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c10p2",
      "title": "قرار ومحاكمة",
      "text": "The coalition demanded a referendum before the legislation could take effect, and the mandate from the ballot was narrow. A councilor called the rule unconstitutional, and the legislature argued that the constitution allowed it. The diplomat met the regime to discuss the treaty and the sovereignty of the embassy, and the case fell under the jurisdiction of a judicial body. The ruling came after the testimony of a witness who had to testify twice. The prosecutor asked for a conviction, and the defense answered with an indictment of its own.",
      "qs": [
        {
          "q": "What did the coalition demand before the legislation could take effect?",
          "opts": [
            "A referendum",
            "A treaty",
            "A verdict",
            "A testimony"
          ],
          "a": 0
        },
        {
          "q": "Who called the rule unconstitutional?",
          "opts": [
            "A councilor",
            "The diplomat",
            "The prosecutor",
            "A witness"
          ],
          "a": 0
        },
        {
          "q": "Why did the witness have to testify twice?",
          "opts": [
            "The question does not say why",
            "Because the judge asked",
            "Because of the treaty",
            "Because of the referendum"
          ],
          "a": 0
        }
      ]
    }
  ]
},
{
  "after": 15,
  "from": 11,
  "to": 15,
  "level": "C1",
  "passages": [
    {
      "id": "c1c15p1",
      "title": "شغل ودراسة وبيت",
      "text": "The recruitment of personnel went to a delegate who could supervise the roster, and the supervisor had to appoint a contractor for the tenure of the new post. A freshman and a sophomore both needed tuition and guidance, so the educator assigned a mentor and a counselor. The excellence of the program was exceptional, and the mature student enrolled without a spouse or parental support. In the nursery an infant was beloved by a widow who worked as a companion, and her loyalty was mutual. The landlord asked the tenant for a deposit on the residence in the suburban street.",
      "qs": [
        {
          "q": "Who had to appoint a contractor?",
          "opts": [
            "The supervisor",
            "The freshman",
            "The mentor",
            "The tenant"
          ],
          "a": 0
        },
        {
          "q": "What did the freshman and the sophomore both need?",
          "opts": [
            "Tuition and guidance",
            "A contractor",
            "A deposit",
            "A roster"
          ],
          "a": 0
        },
        {
          "q": "Who asked the tenant for a deposit?",
          "opts": [
            "The landlord",
            "The widow",
            "The educator",
            "The delegate"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c15p2",
      "title": "حافلة ومخزن وشعور",
      "text": "The municipal plan put an intersection beside the transit stop, where a carriage waited to carry cargo from the warehouse to the fleet. A vessel at the dock unloaded a catalog that listed every item in the inventory, and the booking was handled with care. The coordination of the whole setup was operational and timely, and the reliability of the processing was checked twice. Grief and guilt turned to rage, then to hatred, but mercy and compassion kept some dignity. Resilience carried them through the misery, and the frustration of the wait was real.",
      "qs": [
        {
          "q": "Where did the carriage carry cargo from?",
          "opts": [
            "The warehouse",
            "The intersection",
            "The dock",
            "The catalog"
          ],
          "a": 0
        },
        {
          "q": "What did the vessel unload?",
          "opts": [
            "A catalog",
            "A carriage",
            "A booking",
            "A fleet"
          ],
          "a": 0
        },
        {
          "q": "What kept some dignity?",
          "opts": [
            "Mercy and compassion",
            "Grief and guilt",
            "The rage",
            "The hatred"
          ],
          "a": 0
        }
      ]
    }
  ]
},
{
  "after": 20,
  "from": 16,
  "to": 20,
  "level": "C1",
  "passages": [
    {
      "id": "c1c20p1",
      "title": "كلام وخطاب",
      "text": "The speaker was articulate and vocal, and his rhetoric filled the discourse with irony. A transcript of the interview showed that he had chosen to exaggerate, and the claim was misleading rather than transparent. A verse of the declaration was read aloud and pronounced clearly, and a notification was sent to notify every member. The memo and the memoir were both anonymous, and the biography had to correspond with the archive. The formula was formulated to be applicable to each case, and the results were listed respectively.",
      "qs": [
        {
          "q": "What showed that he had chosen to exaggerate?",
          "opts": [
            "A transcript of the interview",
            "The memoir",
            "The verse",
            "The notification"
          ],
          "a": 0
        },
        {
          "q": "What was sent to notify every member?",
          "opts": [
            "A notification",
            "A memo",
            "A verse",
            "An archive"
          ],
          "a": 0
        },
        {
          "q": "What did the biography have to correspond with?",
          "opts": [
            "The archive",
            "The formula",
            "The transcript",
            "The declaration"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c20p2",
      "title": "مظاهرة وسوق",
      "text": "An activist spoke about aggression and the acute problem of abortion, and an amateur reporter drew an analogy with the acid spill near the aluminum plant. The alliance aligned with a new ally, and an anonymous angel of a donor paid for the apparel that was so appealing to the appetite of the crowd. The applause showed real appreciation for the accomplishment, and the accessory came from the archive of the arena. An assassination attempt made the array of banners shake, and the assembly began to aspire to something authentic.",
      "qs": [
        {
          "q": "What did the amateur reporter draw?",
          "opts": [
            "An analogy with the acid spill",
            "A banner",
            "An array of tables",
            "A donation"
          ],
          "a": 0
        },
        {
          "q": "Who paid for the apparel?",
          "opts": [
            "An anonymous donor",
            "The activist",
            "The amateur reporter",
            "The alliance"
          ],
          "a": 0
        },
        {
          "q": "What did the applause show?",
          "opts": [
            "Real appreciation for the accomplishment",
            "Aggression",
            "An appetite",
            "An analogy"
          ],
          "a": 0
        }
      ]
    }
  ]
},
{
  "after": 25,
  "from": 21,
  "to": 25,
  "level": "C1",
  "passages": [
    {
      "id": "c1c25p1",
      "title": "لجنة وقرار",
      "text": "The commissioner asked the collective to collaborate on a plan that could compel every member to comply with the new rules. Compliance was not optional, and the compensation offered had to compensate for the loss. The competence of the team was never in doubt, and a competent engineer was chosen to compile the report and complement the data. The complexity of the composition was a complication, but a compromise was reached before the closure. One member chose to conceal a concession, and the confession came later.",
      "qs": [
        {
          "q": "Who asked the collective to collaborate?",
          "opts": [
            "The commissioner",
            "The engineer",
            "The member",
            "The team"
          ],
          "a": 0
        },
        {
          "q": "What was chosen to compile the report?",
          "opts": [
            "A competent engineer",
            "The commissioner",
            "A collective",
            "A compromise"
          ],
          "a": 0
        },
        {
          "q": "What did one member choose to conceal?",
          "opts": [
            "A concession",
            "A confession",
            "The closure",
            "The compensation"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c25p2",
      "title": "حملة ومعركة",
      "text": "The campaign was costly, and the creator had to contend with a corrupt network that would corrupt every official it touched. The correction came from a credible source, and the countless volunteers were decisive. The crown of the old building was covered in copper, and the debris after the collapse had to be cleared. A cult of personality began to dawn on the crowd, and the default position was defensive. The deficiency was obvious, and the decision-making process had to defy it. The delegation was delicate, and a demon of a rumour spread fast.",
      "qs": [
        {
          "q": "What did the creator have to contend with?",
          "opts": [
            "A corrupt network",
            "The crown",
            "The debris",
            "A cult"
          ],
          "a": 0
        },
        {
          "q": "Where did the correction come from?",
          "opts": [
            "A credible source",
            "The delegation",
            "The crowd",
            "The volunteers"
          ],
          "a": 0
        },
        {
          "q": "What was the default position?",
          "opts": [
            "Defensive",
            "Decisive",
            "Costly",
            "Delicate"
          ],
          "a": 0
        }
      ]
    }
  ]
},
{
  "after": 30,
  "from": 26,
  "to": 30,
  "level": "C1",
  "passages": [
    {
      "id": "c1c30p1",
      "title": "منصة ومشروع",
      "text": "The report was disturbing, and the domain of the drone was the sky above the coast, where the footage seemed to drown in noise. A duo of engineers chose to embark on a dual system that could elevate the drone and embed a sensor in the frame. The emergence of a rival did not empower anyone, and the endless endeavor had to encompass every test. The company began to endorse the product, and the endorsement helped it endure. Enforcement of the new rule was an encouraging sign, and the enterprise began to enrich the whole market.",
      "qs": [
        {
          "q": "Where was the domain of the drone?",
          "opts": [
            "The sky above the coast",
            "The market",
            "The lab",
            "The coast road"
          ],
          "a": 0
        },
        {
          "q": "What did the duo of engineers choose to do?",
          "opts": [
            "Embark on a dual system",
            "Endorse the product",
            "Enrich the market",
            "Enforce the rule"
          ],
          "a": 0
        },
        {
          "q": "What did the endorsement help the product do?",
          "opts": [
            "Endure",
            "Elevate",
            "Embed",
            "Expire"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c30p2",
      "title": "حملة وجمعية",
      "text": "The feminist filmmaker used a filter to show the fiber of daily life, and the fire was fierce near the firearm of a guard. A flaw in the plan was obvious to anyone who could grasp it, and the flawed design began to flee from the market. The fit was poor, and flexibility was needed before the whole effort could flourish. A fundraising evening had a glorious result, and the glory of the evening was the funeral of the old rule. The governance of the fund had grace and gravity, and a hack of the hardware was a hazard nobody expected.",
      "qs": [
        {
          "q": "What did the filmmaker use a filter to show?",
          "opts": [
            "The fiber of daily life",
            "The firearm",
            "The funeral",
            "The hardware"
          ],
          "a": 0
        },
        {
          "q": "What was needed before the effort could flourish?",
          "opts": [
            "Flexibility",
            "A filter",
            "A fundraiser",
            "A guard"
          ],
          "a": 0
        },
        {
          "q": "What was a hazard nobody expected?",
          "opts": [
            "A hack of the hardware",
            "The funeral",
            "The glory",
            "The fit"
          ],
          "a": 0
        }
      ]
    }
  ]
},
{
  "after": 35,
  "from": 31,
  "to": 35,
  "level": "C1",
  "passages": [
    {
      "id": "c1c35p1",
      "title": "مدينة ومؤسسة",
      "text": "The hospitality sector became a hub for a hybrid workforce, and identification was required at the gate of every building. The implementation of the plan was inadequate, and an inappropriate remark caused immense damage. The inability to include everyone was an inequality of its own, and the inclusive policy had to incur a cost. An indigenous leader began to induce the ministry to act, and an influential report was enough to inhibit the worst options. The inspection was intact, and the intake of new staff was insufficient for the institutional load.",
      "qs": [
        {
          "q": "What was required at the gate of every building?",
          "opts": [
            "Identification",
            "Hospitality",
            "An inspection",
            "An intake"
          ],
          "a": 0
        },
        {
          "q": "Who began to induce the ministry to act?",
          "opts": [
            "An indigenous leader",
            "An influential inspector",
            "The ministry itself",
            "The new staff"
          ],
          "a": 0
        },
        {
          "q": "What was insufficient for the institutional load?",
          "opts": [
            "The intake of new staff",
            "The identification",
            "The hospitality",
            "The inspection"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c35p2",
      "title": "بحث ومظاهرة",
      "text": "The research was integral to the integrated plan, and the intellectual intensity began to intensify. The intent was clear, and an interactive map made the interference easy to see. The interim report covered the interior of the site, and an intriguing detail was the joint work of two teams. The isolation of the landmark was a justification for the laser survey. A large-scale lobby invoked the legacy of the kingdom, and the latter leap was the legendary part. The lengthy debate was liable to linger, and the likelihood of a merger was marginal.",
      "qs": [
        {
          "q": "What made the interference easy to see?",
          "opts": [
            "An interactive map",
            "The interim report",
            "The laser survey",
            "The lobby"
          ],
          "a": 0
        },
        {
          "q": "What was a justification for the laser survey?",
          "opts": [
            "The isolation of the landmark",
            "The merger",
            "The lobby",
            "The legacy"
          ],
          "a": 0
        },
        {
          "q": "What was marginal?",
          "opts": [
            "The likelihood of a merger",
            "The intensity",
            "The interior",
            "The debate"
          ],
          "a": 0
        }
      ]
    }
  ]
},
{
  "after": 40,
  "from": 36,
  "to": 40,
  "level": "C1",
  "passages": [
    {
      "id": "c1c40p1",
      "title": "جمعية وحملة",
      "text": "The nonprofit ran a nationwide campaign, and the niche it found was neglect that nobody wanted to nod at. Nonetheless, the objections were notable, and a novel approach was offered as an alternative. The organization had to oblige its partners, and an occasional occurrence could offset the cost. A few chose to opt for an optical reader instead of an oral report, and the orientation of the whole program had to originate from the outlet itself. The outlook was bright, but the outrage of outsiders was overwhelming.",
      "qs": [
        {
          "q": "What was the niche the nonprofit found?",
          "opts": [
            "Neglect that nobody wanted to nod at",
            "An optical reader",
            "A nationwide outlet",
            "An oral report"
          ],
          "a": 0
        },
        {
          "q": "What could offset the cost?",
          "opts": [
            "An occasional occurrence",
            "The outrage",
            "The objection",
            "The orientation"
          ],
          "a": 0
        },
        {
          "q": "Whose outrage was overwhelming?",
          "opts": [
            "Outsiders",
            "Partners",
            "Volunteers",
            "Readers"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c40p2",
      "title": "براءة وطلب",
      "text": "The pastor oversaw the petition, and a practitioner with a patent began to portray the pathway as a pioneer route. The pledge to persist was persistent, and a pharmaceutical company had to prescribe a prescription that would postpone the pickup. The poll showed a peak of support, and the pirate of the pond was a predator of the local prey. A precedent had to prevail, and the prevalence of prejudice made the preliminary report problematic. The privilege of the probe was that it could prioritize the prevention of a protective order.",
      "qs": [
        {
          "q": "Who oversaw the petition?",
          "opts": [
            "The pastor",
            "The practitioner",
            "The pirate",
            "The predator"
          ],
          "a": 0
        },
        {
          "q": "What did the pharmaceutical company have to prescribe?",
          "opts": [
            "A prescription",
            "A pledge",
            "A patent",
            "A poll"
          ],
          "a": 0
        },
        {
          "q": "What made the preliminary report problematic?",
          "opts": [
            "The prevalence of prejudice",
            "The peak of support",
            "The pathway",
            "The probe"
          ],
          "a": 0
        }
      ]
    }
  ]
},
{
  "after": 45,
  "from": 41,
  "to": 45,
  "level": "C1",
  "passages": [
    {
      "id": "c1c45p1",
      "title": "إصلاح ومظاهرة",
      "text": "The government promised a remedy and a reminder of its pledge, and the removal of the old rule was a render of good faith. The renewal of the program had to reproduce what worked, and a renowned replacement was hard to resemble. Resistance to the restoration was real, and the retreat began before anyone could retrieve the file. The revelation brought revenge, and the reverse of the policy was a revival nobody expected. The revolutionary rifle appeared at the riot, and the ritual that followed was a robust sign of solidarity.",
      "qs": [
        {
          "q": "What did the removal of the old rule show?",
          "opts": [
            "A render of good faith",
            "A revival",
            "A retreat",
            "A remedy"
          ],
          "a": 0
        },
        {
          "q": "What happened before anyone could retrieve the file?",
          "opts": [
            "The retreat began",
            "The renewal started",
            "The riot ended",
            "The ritual began"
          ],
          "a": 0
        },
        {
          "q": "What appeared at the riot?",
          "opts": [
            "The revolutionary rifle",
            "The replacement",
            "The reminder",
            "The revelation"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c45p2",
      "title": "تحقيق وسوق",
      "text": "A scam had to be investigated with scrutiny, and the scope of the probe was a seasonal segment of the market. The settlement was sealed after a selective review, and the sensation of the sequel was a matter of sensitivity and sentiment. The separation of the two sides was a shatter of sheer hope, and a sigh came from the crowd at the same time. The sketch was a sin against the truth, and some chose to skip the slot where the smash happened. The shares began to soar, and a socialist argued that the sole benefit went solely to one fund.",
      "qs": [
        {
          "q": "What was the scope of the probe?",
          "opts": [
            "A seasonal segment of the market",
            "The settlement",
            "The sequel",
            "The sketch"
          ],
          "a": 0
        },
        {
          "q": "What came from the crowd at the same time?",
          "opts": [
            "A sigh",
            "A smash",
            "A shatter",
            "A sketch"
          ],
          "a": 0
        },
        {
          "q": "What began to soar?",
          "opts": [
            "The shares",
            "The scope",
            "The settlement",
            "The sensation"
          ],
          "a": 0
        }
      ]
    }
  ]
},
{
  "after": 48,
  "from": 46,
  "to": 48,
  "level": "C1",
  "passages": [
    {
      "id": "c1c48p1",
      "title": "آخر مراجعة: مدينة بتتغير",
      "text": "The transformation of the port was a tremendous change, and the tribute to the old workers was a symbolic one. A trigger for the whole plan was a report that had to tackle the traffic, and the triumph came with a turnout nobody predicted. A twist in the story was that a trustee resigned, and the underlying reason had to undermine nothing. Undoubtedly the plan will unify the two districts, and an unprecedented loan made it possible to unveil the new terminal. The upcoming vote will uphold the promise, and an urgent review had to utilize every tool.",
      "qs": [
        {
          "q": "What was a trigger for the whole plan?",
          "opts": [
            "A report that had to tackle the traffic",
            "The tribute",
            "The turnout",
            "The loan"
          ],
          "a": 0
        },
        {
          "q": "Why did a trustee resign?",
          "opts": [
            "The text does not say",
            "Because of the loan",
            "Because of the vote",
            "Because of the traffic"
          ],
          "a": 0
        },
        {
          "q": "What made the new terminal possible?",
          "opts": [
            "An unprecedented loan",
            "The turnout",
            "The tribute",
            "The vote"
          ],
          "a": 0
        }
      ]
    },
    {
      "id": "c1c48p2",
      "title": "آخر مراجعة: ناس وأرقام",
      "text": "The veteran worker said the plant was still viable, and the vibrant market outside was a different world. A vice nobody talked about was the vicious circle of low pay, and a company that would violate the safety rules had already been fined. The violation was recorded, and the workers made a vow to report the next one. A whip of the party was wholly behind the law, and the leader promised to widen the program. The width of the road could not change, and the willingness of the farmers was another question. A worthwhile reform takes years, and the harvest will yield less.",
      "qs": [
        {
          "q": "What did the veteran worker say about the plant?",
          "opts": [
            "That it was still viable",
            "That it would close",
            "That it was new",
            "That it was sold"
          ],
          "a": 0
        },
        {
          "q": "What did the workers make a vow to do?",
          "opts": [
            "Report the next violation",
            "Widen the road",
            "Change the law",
            "Leave the plant"
          ],
          "a": 0
        },
        {
          "q": "What will yield less?",
          "opts": [
            "The harvest",
            "The market",
            "The program",
            "The road"
          ],
          "a": 0
        }
      ]
    }
  ]
}
];
