/* Bundled game data for Ripple Chamber. No network fetch. */
var RC_DATA = {
  "research": [
    {
      "key": "research-cpv",
      "name": "CP violation",
      "description": "Matter and antimatter do not quite mirror each other.",
      "cost_increase": 1.8,
      "image": "media/icons/CPV.svg",
      "info": "html/CPV.html",
      "state": {
        "reputation": 1.0,
        "cost": 10.0,
        "info_levels": [
          1,
          5,
          10,
          15,
          20
        ]
      }
    },
    {
      "key": "research-jpsi",
      "name": "J/ψ",
      "description": "A narrow, startling bound state of charm and anticharm.",
      "cost_increase": 1.7,
      "image": "media/icons/Jpsi.svg",
      "info": "html/Jpsi.html",
      "state": {
        "reputation": 6.0,
        "cost": 400.0,
        "info_levels": [
          1,
          5
        ]
      }
    },
    {
      "key": "research-tau",
      "name": "τ lepton",
      "description": "A third charged lepton, heavier than anyone expected.",
      "cost_increase": 1.6,
      "image": "media/icons/tau.svg",
      "info": "html/tau.html",
      "state": {
        "reputation": 33.0,
        "cost": 10000.0,
        "info_levels": [
          1,
          5
        ]
      }
    },
    {
      "key": "research-beauty",
      "name": "Beauty quark",
      "description": "A fifth quark, heavier and longer-lived than charm.",
      "cost_increase": 1.5,
      "image": "media/icons/b.svg",
      "info": "html/b.html",
      "state": {
        "reputation": 185.0,
        "cost": 200000.0,
        "info_levels": [
          1,
          5
        ]
      }
    },
    {
      "key": "research-gluons",
      "name": "Gluons",
      "description": "The carriers of the strong force, binding quarks together.",
      "cost_increase": 1.4,
      "image": "media/icons/gluons.svg",
      "info": "html/gluons.html",
      "state": {
        "reputation": 1000.0,
        "cost": 3000000.0,
        "info_levels": [
          1
        ]
      }
    },
    {
      "key": "research-weak",
      "name": "W and Z boson",
      "description": "The massive messengers of the weak interaction.",
      "cost_increase": 1.35,
      "image": "media/icons/weak.svg",
      "info": "html/weak.html",
      "state": {
        "reputation": 5400.0,
        "cost": 32000000.0,
        "info_levels": [
          1
        ]
      }
    },
    {
      "key": "research-top",
      "name": "Top quark",
      "description": "The heaviest known elementary particle.",
      "cost_increase": 1.3,
      "image": "media/icons/t.svg",
      "info": "html/top.html",
      "state": {
        "reputation": 30000.0,
        "cost": 128000000.0,
        "info_levels": [
          1
        ]
      }
    },
    {
      "key": "research-boscillations",
      "name": "B oscillation",
      "description": "Neutral B mesons that turn into their own antiparticles.",
      "cost_increase": 1.25,
      "image": "media/icons/BBbar.svg",
      "info": "html/BBbar.html",
      "state": {
        "reputation": 160000.0,
        "cost": 900000000.0,
        "info_levels": [
          1
        ]
      }
    },
    {
      "key": "research-higgs",
      "name": "Higgs boson",
      "description": "The boson tied to the field that gives others their mass.",
      "cost_increase": 1.2,
      "image": "media/icons/H.svg",
      "info": "html/H.html",
      "state": {
        "reputation": 900000.0,
        "cost": 5000000000.0,
        "info_levels": [
          1,
          5,
          10,
          15,
          20
        ]
      }
    },
    {
      "key": "research-dstars",
      "name": "D*s⁻",
      "description": "An excited charm-strange meson at the edge of the table.",
      "cost_increase": 1.15,
      "image": "media/icons/Dstar_s.svg",
      "info": "html/Dstar_s.html",
      "state": {
        "reputation": 4750000.0,
        "cost": 24000000000.0,
        "info_levels": [
          1
        ]
      }
    },
    {
      "key": "research-xib",
      "name": "Ξb'- and Ξb*-",
      "description": "Two unexpected beauty baryons in the cascade family.",
      "cost_increase": 1.15,
      "image": "media/icons/Xi_b.svg",
      "info": "html/Xi_b.html",
      "state": {
        "reputation": 25000000.0,
        "cost": 90000000000.0,
        "info_levels": [
          1
        ]
      }
    }
  ],
  "workers": [
    {
      "key": "workers-masterstudents",
      "name": "Junior Observers",
      "description": "Eager newcomers who watch the chamber and log every flicker.",
      "cost_increase": 1.5,
      "state": {
        "cost": 40.0,
        "rate": 1.0
      }
    },
    {
      "key": "workers-phdstudents",
      "name": "Graduate Researchers",
      "description": "They stay late, argue over tracks, and slowly become the lab.",
      "cost_increase": 1.45,
      "state": {
        "cost": 600.0,
        "rate": 8.0
      }
    },
    {
      "key": "workers-postdocs",
      "name": "Postdoctoral Fellows",
      "description": "Seasoned hands who already know which ripples matter.",
      "cost_increase": 1.4,
      "state": {
        "cost": 7500.0,
        "rate": 25.0
      }
    },
    {
      "key": "workers-fellows",
      "name": "Research Fellows",
      "description": "Independent minds with time to follow a strange idea.",
      "cost_increase": 1.35,
      "state": {
        "cost": 80000.0,
        "rate": 100.0
      }
    },
    {
      "key": "workers-permanent",
      "name": "Staff Scientists",
      "description": "The people who keep the chamber aligned year after year.",
      "cost_increase": 1.3,
      "state": {
        "cost": 700000.0,
        "rate": 9000.0
      }
    },
    {
      "key": "workers-profs",
      "name": "Principal Investigators",
      "description": "They set the questions and defend the work in public.",
      "cost_increase": 1.25,
      "state": {
        "cost": 5000000.0,
        "rate": 120000.0
      }
    },
    {
      "key": "workers-nobel",
      "name": "Laureates",
      "description": "A few rare visitors whose names already hang in the hall.",
      "cost_increase": 1.2,
      "state": {
        "cost": 30000000.0,
        "rate": 1500000.0
      }
    },
    {
      "key": "workers-summies",
      "name": "Summer Students",
      "description": "A burst of energy for a season, then they scatter.",
      "cost_increase": 1.15,
      "state": {
        "cost": 125000000.0,
        "rate": 20000000.0
      }
    }
  ],
  "upgrades": [
    {
      "key": "upgrade-masterstudents1",
      "name": "Shared Quarters",
      "description": "A shared room for all your Junior Observers. Used to be a server room.",
      "effect": "Junior Observers produce +2 data per second.",
      "icon": "icon-group",
      "cost": 400.0,
      "targets": [
        {
          "key": "workers-masterstudents",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "workers-masterstudents",
          "property": "hired",
          "threshold": 5
        }
      ],
      "constant": 2
    },
    {
      "key": "upgrade-masterstudents2",
      "name": "Own desk",
      "description": "Not having to share one is a blessing.",
      "effect": "Junior Observers produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 4000.0,
      "targets": [
        {
          "key": "workers-masterstudents",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-masterstudents1",
          "property": "used",
          "threshold": 1
        },
        {
          "key": "workers-phdstudents",
          "property": "hired",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-masterstudents3",
      "name": "Grid Access",
      "description": "Give your Junior Observers access to high performance computing resources.",
      "effect": "Junior Observers produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 40000.0,
      "targets": [
        {
          "key": "workers-masterstudents",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-masterstudents2",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-masterstudents4",
      "name": "Mentoring",
      "description": "Weekly counseling with a professional physicist.",
      "effect": "Junior Observers produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 400000.0,
      "targets": [
        {
          "key": "workers-masterstudents",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-masterstudents3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-phdstudents1",
      "name": "Thesis supervision",
      "description": "Somebody takes care of your Graduate Researchers.",
      "effect": "Graduate Researchers produce +16 data per second.",
      "icon": "icon-group",
      "cost": 6000.0,
      "targets": [
        {
          "key": "workers-phdstudents",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "workers-phdstudents",
          "property": "hired",
          "threshold": 5
        }
      ],
      "constant": 16
    },
    {
      "key": "upgrade-phdstudents2",
      "name": "Own office",
      "description": "Each PhD student gets a quiet place for themselves.",
      "effect": "Graduate Researchers produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 60000.0,
      "targets": [
        {
          "key": "workers-phdstudents",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-phdstudents1",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-phdstudents3",
      "name": "Research Abroad",
      "description": "1 year of research stay abroad for your Graduate Researchers.",
      "effect": "Graduate Researchers produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 600000.0,
      "targets": [
        {
          "key": "workers-phdstudents",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-phdstudents2",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-phdstudents4",
      "name": "Student Assistant",
      "description": "A personal assistant that takes care of boring tasks.",
      "effect": "Graduate Researchers produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 6000000.0,
      "targets": [
        {
          "key": "workers-phdstudents",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-phdstudents3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-postdocs1",
      "name": "Project Management Seminar",
      "description": "Hard work also requires soft skills.",
      "effect": "Postdoctoral Fellows produce +50 data per second.",
      "icon": "icon-group",
      "cost": 75000.0,
      "targets": [
        {
          "key": "workers-postdocs",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "workers-postdocs",
          "property": "hired",
          "threshold": 5
        }
      ],
      "constant": 50
    },
    {
      "key": "upgrade-postdocs2",
      "name": "Higher Travel Allowances",
      "description": "Let your Postdoctoral Fellows go to more conferences.",
      "effect": "Postdoctoral Fellows produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 750000.0,
      "targets": [
        {
          "key": "workers-postdocs",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-postdocs1",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-postdocs3",
      "name": "Teaching-free year",
      "description": "A year without teaching means more productivity.",
      "effect": "Postdoctoral Fellows produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 7500000.0,
      "targets": [
        {
          "key": "workers-postdocs",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-postdocs2",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-postdocs4",
      "name": "Job security",
      "description": "You wish...",
      "effect": "Postdoctoral Fellows produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 75000000.0,
      "targets": [
        {
          "key": "workers-postdocs",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-postdocs3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-fellows1",
      "name": "Video Meetings",
      "description": "Participate but also get work done.",
      "effect": "Fellows produce +4k data per second.",
      "icon": "icon-group",
      "cost": 600000.0,
      "targets": [
        {
          "key": "workers-fellows",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "workers-fellows",
          "property": "hired",
          "threshold": 5
        }
      ],
      "constant": 4000.0
    },
    {
      "key": "upgrade-fellows2",
      "name": "An Extra Year",
      "description": "Extend your fellows' contracts.",
      "effect": "Fellows produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 6000000.0,
      "targets": [
        {
          "key": "workers-fellows",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-fellows1",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-fellows3",
      "name": "External Funding",
      "description": "Your fellows are happier and you don't have to pay for it. Excellent!",
      "effect": "Fellows produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 60000000.0,
      "targets": [
        {
          "key": "workers-fellows",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-fellows2",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-fellows4",
      "name": "Pet Cat",
      "description": "Makes sure your fellows go home at one point and eventually get some rest.",
      "effect": "Fellows produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 600000000.0,
      "targets": [
        {
          "key": "workers-fellows",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-fellows3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-permanent1",
      "name": "Daycare",
      "description": "Someone to take care of your staff's children.",
      "effect": "Permanent staff produces +20k data per second.",
      "icon": "icon-group",
      "cost": 6500000.0,
      "targets": [
        {
          "key": "workers-permanent",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "workers-permanent",
          "property": "hired",
          "threshold": 5
        }
      ],
      "constant": 20000.0
    },
    {
      "key": "upgrade-permanent2",
      "name": "Company Car",
      "description": "Let your Staff use cars you pay for.",
      "effect": "Permanent staff produces twice as much data per second.",
      "icon": "icon-group",
      "cost": 65000000.0,
      "targets": [
        {
          "key": "workers-permanent",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-permanent1",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-permanent3",
      "name": "Leadership Seminar",
      "description": "Teach your Staff Scientists some people skills.",
      "effect": "Permanent staff produces twice as much data per second.",
      "icon": "icon-group",
      "cost": 650000000.0,
      "targets": [
        {
          "key": "workers-permanent",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-permanent2",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-permanent4",
      "name": "Office close to the Coffee Machine",
      "description": "Coffee => Productivity. Simple.",
      "effect": "Permanent staff produces twice as much data per second.",
      "icon": "icon-group",
      "cost": 6500000000.0,
      "targets": [
        {
          "key": "workers-permanent",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-permanent3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-profs1",
      "name": "More TAs",
      "description": "Hire extra teaching assistants to take work off your principal investigators' shoulders.",
      "effect": "Professors produce +300k data per second.",
      "icon": "icon-group",
      "cost": 50000000.0,
      "targets": [
        {
          "key": "workers-profs",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "workers-profs",
          "property": "hired",
          "threshold": 5
        }
      ],
      "constant": 300000.0
    },
    {
      "key": "upgrade-profs2",
      "name": "Extra Secretary",
      "description": "Secretaries have to do a lot of work at the institute. It's good to have them!",
      "effect": "Professors produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 500000000.0,
      "targets": [
        {
          "key": "workers-profs",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-profs1",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-profs3",
      "name": "Sabbatical",
      "description": "Principal investigators take a year off teaching to be more productive.",
      "effect": "Professors produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 5000000000.0,
      "targets": [
        {
          "key": "workers-profs",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-profs2",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-profs4",
      "name": "Online Courses",
      "description": "Record once, use often. No more useless time spent in lectures.",
      "effect": "Professors produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 50000000000.0,
      "targets": [
        {
          "key": "workers-profs",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-profs3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-nobel1",
      "name": "Ceremony Supper",
      "description": "Delicious Swedish Meatballs that are (probably) served at the Nobel Prize ceremony.",
      "effect": "Laureates produce +3M data per second.",
      "icon": "icon-group",
      "cost": 300000000.0,
      "targets": [
        {
          "key": "workers-nobel",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "workers-nobel",
          "property": "hired",
          "threshold": 5
        }
      ],
      "constant": 3000000.0
    },
    {
      "key": "upgrade-nobel2",
      "name": "Street Names",
      "description": "Name the streets at your facility after Laureates.",
      "effect": "Laureates produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 3000000000.0,
      "targets": [
        {
          "key": "workers-nobel",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-nobel1",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-nobel3",
      "name": "Summer Vacation",
      "description": "At this point in their career your Laureates can afford to take a vacation once in a while.",
      "effect": "Laureates produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 30000000000.0,
      "targets": [
        {
          "key": "workers-nobel",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-nobel2",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-nobel4",
      "name": "Second Nobel Prize",
      "description": "Only Marie Curie and John Bardeen received such high honours in Physics.",
      "effect": "Laureates produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 300000000000.0,
      "targets": [
        {
          "key": "workers-nobel",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-nobel3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-summies1",
      "name": "Summer Lectures",
      "description": "Interesting lectures given by the best in the field.",
      "effect": "Summer Students produce +80M data per second.",
      "icon": "icon-group",
      "cost": 2000000000.0,
      "targets": [
        {
          "key": "workers-summies",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "workers-summies",
          "property": "hired",
          "threshold": 5
        }
      ],
      "constant": 80000000.0
    },
    {
      "key": "upgrade-summies2",
      "name": "Poster Sessions",
      "description": "Have your summer students prepare interesting posters and explain them to their peers.",
      "effect": "Summer Students produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 20000000000.0,
      "targets": [
        {
          "key": "workers-summies",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-summies1",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-summies3",
      "name": "Barbecue",
      "description": "A nice get-together to increase morale in the group.",
      "effect": "Summer Students produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 200000000000.0,
      "targets": [
        {
          "key": "workers-summies",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-summies2",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-summies4",
      "name": "Ring-Hall Gatherings",
      "description": "Awesome parties in the old pump hall under the ring. Sure the hangover does not increase productivity but your morale gets a huge boost.",
      "effect": "Summer Students produce twice as much data per second.",
      "icon": "icon-group",
      "cost": 2000000000000.0,
      "targets": [
        {
          "key": "workers-summies",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-summies3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-coffee",
      "name": "Free coffee",
      "description": "Addictively delicious. Also free.",
      "effect": "All workers produce twice as much data per second.",
      "icon": "icon-coffee",
      "cost": 80000000000.0,
      "targets": [
        {
          "key": "workers-phdstudents",
          "property": "rate"
        },
        {
          "key": "workers-postdocs",
          "property": "rate"
        },
        {
          "key": "workers-fellows",
          "property": "rate"
        },
        {
          "key": "workers-permanent",
          "property": "rate"
        },
        {
          "key": "workers-profs",
          "property": "rate"
        },
        {
          "key": "workers-nobel",
          "property": "rate"
        },
        {
          "key": "workers-summies",
          "property": "rate"
        }
      ],
      "requirements": [
        {
          "key": "workers-phdstudents",
          "property": "hired",
          "threshold": 1
        },
        {
          "key": "workers-postdocs",
          "property": "hired",
          "threshold": 1
        },
        {
          "key": "workers-fellows",
          "property": "hired",
          "threshold": 1
        },
        {
          "key": "workers-permanent",
          "property": "hired",
          "threshold": 1
        },
        {
          "key": "workers-profs",
          "property": "hired",
          "threshold": 1
        },
        {
          "key": "workers-nobel",
          "property": "hired",
          "threshold": 1
        },
        {
          "key": "workers-summies",
          "property": "hired",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy1",
      "name": "√s = 1.4 GeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 200.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [],
      "factor": 2
    },
    {
      "key": "upgrade-energy2",
      "name": "√s = 28 GeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 2000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy1",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy3",
      "name": "√s = 45 GeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 20000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy2",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy4",
      "name": "√s = 209 GeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 200000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy5",
      "name": "√s = 450 GeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 2000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy4",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy6",
      "name": "√s = 800 GeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 20000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy5",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy7",
      "name": "√s = 1 TeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 200000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy6",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy8",
      "name": "√s = 3.5 TeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 2000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy7",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy9",
      "name": "√s = 6 TeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 20000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy8",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy10",
      "name": "√s = 8 TeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 200000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy9",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy11",
      "name": "√s = 13 TeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 2000000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy10",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-energy12",
      "name": "√s = 14 TeV",
      "description": "Increased centre-of-mass energy.",
      "effect": "Double the amount of data per click.",
      "icon": "icon-bolt",
      "cost": 20000000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy11",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-lumi1",
      "name": "L = 1×10³⁰ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+3 data per click.",
      "icon": "icon-bullseye",
      "cost": 800.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [],
      "constant": 3
    },
    {
      "key": "upgrade-lumi2",
      "name": "L = 2×10³⁰ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+15 data per click.",
      "icon": "icon-bullseye",
      "cost": 8000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy1",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 15
    },
    {
      "key": "upgrade-lumi3",
      "name": "L = 4×10³⁰ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+75 data per click.",
      "icon": "icon-bullseye",
      "cost": 80000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy2",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 75
    },
    {
      "key": "upgrade-lumi4",
      "name": "L = 6×10³⁰ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+375 data per click.",
      "icon": "icon-bullseye",
      "cost": 800000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy3",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 375
    },
    {
      "key": "upgrade-lumi5",
      "name": "L = 1×10³¹ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+1875 data per click.",
      "icon": "icon-bullseye",
      "cost": 8000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy4",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 1875
    },
    {
      "key": "upgrade-lumi6",
      "name": "L = 2×10³¹ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+9.4k data per click.",
      "icon": "icon-bullseye",
      "cost": 80000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy5",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 9400
    },
    {
      "key": "upgrade-lumi7",
      "name": "L = 4×10³¹ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+47k data per click.",
      "icon": "icon-bullseye",
      "cost": 800000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy6",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 47000
    },
    {
      "key": "upgrade-lumi8",
      "name": "L = 8×10³¹ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+235k data per click.",
      "icon": "icon-bullseye",
      "cost": 8000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy7",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 235000.0
    },
    {
      "key": "upgrade-lumi9",
      "name": "L = 1×10³² cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+1.2M data per click.",
      "icon": "icon-bullseye",
      "cost": 80000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy8",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 1200000.0
    },
    {
      "key": "upgrade-lumi10",
      "name": "L = 4×10³² cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+6M data per click.",
      "icon": "icon-bullseye",
      "cost": 800000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy9",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 6000000.0
    },
    {
      "key": "upgrade-lumi11",
      "name": "L = 6×10³³ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+30M data per click.",
      "icon": "icon-bullseye",
      "cost": 8000000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy10",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 30000000.0
    },
    {
      "key": "upgrade-lumi12",
      "name": "L = 1×10³⁴ cm⁻²s⁻¹",
      "description": "Increased instantaneous luminosity.",
      "effect": "+150M data per click.",
      "icon": "icon-bullseye",
      "cost": 80000000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy11",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 150000000.0
    },
    {
      "key": "upgrade-sps",
      "name": "High-Energy Synchrotron",
      "description": "A larger particle smasher.",
      "effect": "Ten times the amount of data per click.",
      "icon": "icon-ring",
      "cost": 500000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy3",
          "property": "used",
          "threshold": 1
        },
        {
          "key": "upgrade-lumi3",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 10
    },
    {
      "key": "upgrade-tevatron",
      "name": "Antiproton Collider",
      "description": "A larger particle smasher.",
      "effect": "Ten times the amount of data per click.",
      "icon": "icon-ring",
      "cost": 50000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy6",
          "property": "used",
          "threshold": 1
        },
        {
          "key": "upgrade-lumi6",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 10
    },
    {
      "key": "upgrade-lhc",
      "name": "Grand Hadron Ring",
      "description": "A larger particle smasher.",
      "effect": "Ten times the amount of data per click.",
      "icon": "icon-ring",
      "cost": 50000000000.0,
      "targets": [
        {
          "key": "lab",
          "property": "detector"
        }
      ],
      "requirements": [
        {
          "key": "upgrade-energy9",
          "property": "used",
          "threshold": 1
        },
        {
          "key": "upgrade-lumi9",
          "property": "used",
          "threshold": 1
        }
      ],
      "factor": 10
    },
    {
      "key": "upgrade-cpv1",
      "name": "B factories",
      "description": "",
      "effect": "Future CP violation research gives double the amount of reputation.",
      "icon": "icon-news",
      "cost": 7500,
      "targets": [
        {
          "key": "research-cpv",
          "property": "reputation"
        }
      ],
      "requirements": [
        {
          "key": "research-cpv",
          "property": "level",
          "threshold": 5
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-inspire",
      "name": "Open Archive",
      "description": "Publish your research online.",
      "effect": "Double the reputation for all future research.",
      "icon": "icon-news",
      "cost": 1000000000000.0,
      "targets": [
        {
          "key": "research-cpv",
          "property": "reputation"
        },
        {
          "key": "research-jpsi",
          "property": "reputation"
        },
        {
          "key": "research-tau",
          "property": "reputation"
        },
        {
          "key": "research-beauty",
          "property": "reputation"
        },
        {
          "key": "research-gluons",
          "property": "reputation"
        },
        {
          "key": "research-weak",
          "property": "reputation"
        },
        {
          "key": "research-top",
          "property": "reputation"
        },
        {
          "key": "research-boscillations",
          "property": "reputation"
        },
        {
          "key": "research-higgs",
          "property": "reputation"
        },
        {
          "key": "research-dstars",
          "property": "reputation"
        },
        {
          "key": "research-xib",
          "property": "reputation"
        }
      ],
      "requirements": [
        {
          "key": "research-cpv",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-jpsi",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-tau",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-beauty",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-gluons",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-weak",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-top",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-boscillations",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-higgs",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-dstars",
          "property": "level",
          "threshold": 1
        },
        {
          "key": "research-xib",
          "property": "level",
          "threshold": 1
        }
      ],
      "factor": 2
    },
    {
      "key": "upgrade-lhcb",
      "name": "Beauty Spectrometer",
      "description": "CP violation research on a whole new level.",
      "effect": "Future research of CP violation gives +1M reputation.",
      "icon": "icon-ring",
      "cost": 400000000000.0,
      "targets": [
        {
          "key": "research-cpv",
          "property": "reputation"
        }
      ],
      "requirements": [
        {
          "key": "research-cpv",
          "property": "level",
          "threshold": 15
        },
        {
          "key": "upgrade-lhc",
          "property": "used",
          "threshold": 1
        }
      ],
      "constant": 1000000.0
    }
  ],
  "achievements": [
    {
      "description": "CP violation discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-cpv-1",
      "threshold": 1,
      "targetKey": "research-cpv",
      "targetProperty": "level"
    },
    {
      "description": "J/ψ discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-jpsi-1",
      "threshold": 1,
      "targetKey": "research-jpsi",
      "targetProperty": "level"
    },
    {
      "description": "τ lepton discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-tau-1",
      "threshold": 1,
      "targetKey": "research-tau",
      "targetProperty": "level"
    },
    {
      "description": "Beauty quark discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-beauty-1",
      "threshold": 1,
      "targetKey": "research-beauty",
      "targetProperty": "level"
    },
    {
      "description": "Gluons discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-gluons-1",
      "threshold": 1,
      "targetKey": "research-gluons",
      "targetProperty": "level"
    },
    {
      "description": "W and Z boson discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-weak-1",
      "threshold": 1,
      "targetKey": "research-weak",
      "targetProperty": "level"
    },
    {
      "description": "Top quark discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-top-1",
      "threshold": 1,
      "targetKey": "research-top",
      "targetProperty": "level"
    },
    {
      "description": "B oscillation discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-boscillations-1",
      "threshold": 1,
      "targetKey": "research-boscillations",
      "targetProperty": "level"
    },
    {
      "description": "Higgs boson discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-higgs-1",
      "threshold": 1,
      "targetKey": "research-higgs",
      "targetProperty": "level"
    },
    {
      "description": "D*s⁻ discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-dstars-1",
      "threshold": 1,
      "targetKey": "research-dstars",
      "targetProperty": "level"
    },
    {
      "description": "Ξb'- and Ξb*- discovery!",
      "icon": "icon-cogs",
      "key": "achievement-research-xib-1",
      "threshold": 1,
      "targetKey": "research-xib",
      "targetProperty": "level"
    },
    {
      "description": "CP violation research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-cpv-5",
      "targetProperty": "level",
      "targetKey": "research-cpv",
      "threshold": 5
    },
    {
      "description": "CP violation research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-cpv-25",
      "targetProperty": "level",
      "targetKey": "research-cpv",
      "threshold": 25
    },
    {
      "description": "CP violation research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-cpv-50",
      "targetProperty": "level",
      "targetKey": "research-cpv",
      "threshold": 50
    },
    {
      "description": "CP violation research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-cpv-100",
      "targetProperty": "level",
      "targetKey": "research-cpv",
      "threshold": 100
    },
    {
      "description": "J/ψ research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-jpsi-5",
      "targetProperty": "level",
      "targetKey": "research-jpsi",
      "threshold": 5
    },
    {
      "description": "J/ψ research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-jpsi-25",
      "targetProperty": "level",
      "targetKey": "research-jpsi",
      "threshold": 25
    },
    {
      "description": "J/ψ research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-jpsi-50",
      "targetProperty": "level",
      "targetKey": "research-jpsi",
      "threshold": 50
    },
    {
      "description": "J/ψ research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-jpsi-100",
      "targetProperty": "level",
      "targetKey": "research-jpsi",
      "threshold": 100
    },
    {
      "description": "τ lepton research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-tau-5",
      "targetProperty": "level",
      "targetKey": "research-tau",
      "threshold": 5
    },
    {
      "description": "τ lepton research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-tau-25",
      "targetProperty": "level",
      "targetKey": "research-tau",
      "threshold": 25
    },
    {
      "description": "τ lepton research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-tau-50",
      "targetProperty": "level",
      "targetKey": "research-tau",
      "threshold": 50
    },
    {
      "description": "τ lepton research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-tau-100",
      "targetProperty": "level",
      "targetKey": "research-tau",
      "threshold": 100
    },
    {
      "description": "Beauty quark research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-beauty-5",
      "targetProperty": "level",
      "targetKey": "research-beauty",
      "threshold": 5
    },
    {
      "description": "Beauty quark research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-beauty-25",
      "targetProperty": "level",
      "targetKey": "research-beauty",
      "threshold": 25
    },
    {
      "description": "Beauty quark research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-beauty-50",
      "targetProperty": "level",
      "targetKey": "research-beauty",
      "threshold": 50
    },
    {
      "description": "Beauty quark research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-beauty-100",
      "targetProperty": "level",
      "targetKey": "research-beauty",
      "threshold": 100
    },
    {
      "description": "Gluons research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-gluons-5",
      "targetProperty": "level",
      "targetKey": "research-gluons",
      "threshold": 5
    },
    {
      "description": "Gluons research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-gluons-25",
      "targetProperty": "level",
      "targetKey": "research-gluons",
      "threshold": 25
    },
    {
      "description": "Gluons research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-gluons-50",
      "targetProperty": "level",
      "targetKey": "research-gluons",
      "threshold": 50
    },
    {
      "description": "Gluons research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-gluons-100",
      "targetProperty": "level",
      "targetKey": "research-gluons",
      "threshold": 100
    },
    {
      "description": "W and Z boson research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-weak-5",
      "targetProperty": "level",
      "targetKey": "research-weak",
      "threshold": 5
    },
    {
      "description": "W and Z boson research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-weak-25",
      "targetProperty": "level",
      "targetKey": "research-weak",
      "threshold": 25
    },
    {
      "description": "W and Z boson research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-weak-50",
      "targetProperty": "level",
      "targetKey": "research-weak",
      "threshold": 50
    },
    {
      "description": "W and Z boson research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-weak-100",
      "targetProperty": "level",
      "targetKey": "research-weak",
      "threshold": 100
    },
    {
      "description": "Top quark research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-top-5",
      "targetProperty": "level",
      "targetKey": "research-top",
      "threshold": 5
    },
    {
      "description": "Top quark research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-top-25",
      "targetProperty": "level",
      "targetKey": "research-top",
      "threshold": 25
    },
    {
      "description": "Top quark research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-top-50",
      "targetProperty": "level",
      "targetKey": "research-top",
      "threshold": 50
    },
    {
      "description": "Top quark research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-top-100",
      "targetProperty": "level",
      "targetKey": "research-top",
      "threshold": 100
    },
    {
      "description": "B oscillation research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-boscillations-5",
      "targetProperty": "level",
      "targetKey": "research-boscillations",
      "threshold": 5
    },
    {
      "description": "B oscillation research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-boscillations-25",
      "targetProperty": "level",
      "targetKey": "research-boscillations",
      "threshold": 25
    },
    {
      "description": "B oscillation research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-boscillations-50",
      "targetProperty": "level",
      "targetKey": "research-boscillations",
      "threshold": 50
    },
    {
      "description": "B oscillation research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-boscillations-100",
      "targetProperty": "level",
      "targetKey": "research-boscillations",
      "threshold": 100
    },
    {
      "description": "Higgs boson research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-higgs-5",
      "targetProperty": "level",
      "targetKey": "research-higgs",
      "threshold": 5
    },
    {
      "description": "Higgs boson research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-higgs-25",
      "targetProperty": "level",
      "targetKey": "research-higgs",
      "threshold": 25
    },
    {
      "description": "Higgs boson research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-higgs-50",
      "targetProperty": "level",
      "targetKey": "research-higgs",
      "threshold": 50
    },
    {
      "description": "Higgs boson research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-higgs-100",
      "targetProperty": "level",
      "targetKey": "research-higgs",
      "threshold": 100
    },
    {
      "description": "D*s⁻ research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-dstars-5",
      "targetProperty": "level",
      "targetKey": "research-dstars",
      "threshold": 5
    },
    {
      "description": "D*s⁻ research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-dstars-25",
      "targetProperty": "level",
      "targetKey": "research-dstars",
      "threshold": 25
    },
    {
      "description": "D*s⁻ research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-dstars-50",
      "targetProperty": "level",
      "targetKey": "research-dstars",
      "threshold": 50
    },
    {
      "description": "D*s⁻ research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-dstars-100",
      "targetProperty": "level",
      "targetKey": "research-dstars",
      "threshold": 100
    },
    {
      "description": "Ξb'- and Ξb*- research level 5!",
      "icon": "icon-cogs",
      "key": "achievement-research-xib-5",
      "targetProperty": "level",
      "targetKey": "research-xib",
      "threshold": 5
    },
    {
      "description": "Ξb'- and Ξb*- research level 25!",
      "icon": "icon-cogs",
      "key": "achievement-research-xib-25",
      "targetProperty": "level",
      "targetKey": "research-xib",
      "threshold": 25
    },
    {
      "description": "Ξb'- and Ξb*- research level 50!",
      "icon": "icon-cogs",
      "key": "achievement-research-xib-50",
      "targetProperty": "level",
      "targetKey": "research-xib",
      "threshold": 50
    },
    {
      "description": "Ξb'- and Ξb*- research level 100!",
      "icon": "icon-cogs",
      "key": "achievement-research-xib-100",
      "targetProperty": "level",
      "targetKey": "research-xib",
      "threshold": 100
    },
    {
      "description": "The first Junior Observers hired!",
      "icon": "icon-user",
      "key": "achievement-workers-masterstudents-1",
      "threshold": 1,
      "targetKey": "workers-masterstudents",
      "targetProperty": "hired"
    },
    {
      "description": "The first Graduate Researchers hired!",
      "icon": "icon-user",
      "key": "achievement-workers-phdstudents-1",
      "threshold": 1,
      "targetKey": "workers-phdstudents",
      "targetProperty": "hired"
    },
    {
      "description": "The first Postdoctoral Fellows hired!",
      "icon": "icon-user",
      "key": "achievement-workers-postdocs-1",
      "threshold": 1,
      "targetKey": "workers-postdocs",
      "targetProperty": "hired"
    },
    {
      "description": "The first Research Fellows hired!",
      "icon": "icon-user",
      "key": "achievement-workers-fellows-1",
      "threshold": 1,
      "targetKey": "workers-fellows",
      "targetProperty": "hired"
    },
    {
      "description": "The first Staff Scientists hired!",
      "icon": "icon-user",
      "key": "achievement-workers-permanent-1",
      "threshold": 1,
      "targetKey": "workers-permanent",
      "targetProperty": "hired"
    },
    {
      "description": "The first Tenured Professors hired!",
      "icon": "icon-user",
      "key": "achievement-workers-profs-1",
      "threshold": 1,
      "targetKey": "workers-profs",
      "targetProperty": "hired"
    },
    {
      "description": "The first Laureates hired!",
      "icon": "icon-user",
      "key": "achievement-workers-nobel-1",
      "threshold": 1,
      "targetKey": "workers-nobel",
      "targetProperty": "hired"
    },
    {
      "description": "The first Summer Students hired!",
      "icon": "icon-user",
      "key": "achievement-workers-summies-1",
      "threshold": 1,
      "targetKey": "workers-summies",
      "targetProperty": "hired"
    },
    {
      "description": "5 Junior Observers working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-masterstudents-5",
      "targetProperty": "hired",
      "targetKey": "workers-masterstudents",
      "threshold": 5
    },
    {
      "description": "25 Junior Observers working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-masterstudents-25",
      "targetProperty": "hired",
      "targetKey": "workers-masterstudents",
      "threshold": 25
    },
    {
      "description": "50 Junior Observers working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-masterstudents-50",
      "targetProperty": "hired",
      "targetKey": "workers-masterstudents",
      "threshold": 50
    },
    {
      "description": "100 Junior Observers working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-masterstudents-100",
      "targetProperty": "hired",
      "targetKey": "workers-masterstudents",
      "threshold": 100
    },
    {
      "description": "5 Graduate Researchers working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-phdstudents-5",
      "targetProperty": "hired",
      "targetKey": "workers-phdstudents",
      "threshold": 5
    },
    {
      "description": "25 Graduate Researchers working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-phdstudents-25",
      "targetProperty": "hired",
      "targetKey": "workers-phdstudents",
      "threshold": 25
    },
    {
      "description": "50 Graduate Researchers working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-phdstudents-50",
      "targetProperty": "hired",
      "targetKey": "workers-phdstudents",
      "threshold": 50
    },
    {
      "description": "100 Graduate Researchers working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-phdstudents-100",
      "targetProperty": "hired",
      "targetKey": "workers-phdstudents",
      "threshold": 100
    },
    {
      "description": "5 Postdoctoral Fellows working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-postdocs-5",
      "targetProperty": "hired",
      "targetKey": "workers-postdocs",
      "threshold": 5
    },
    {
      "description": "25 Postdoctoral Fellows working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-postdocs-25",
      "targetProperty": "hired",
      "targetKey": "workers-postdocs",
      "threshold": 25
    },
    {
      "description": "50 Postdoctoral Fellows working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-postdocs-50",
      "targetProperty": "hired",
      "targetKey": "workers-postdocs",
      "threshold": 50
    },
    {
      "description": "100 Postdoctoral Fellows working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-postdocs-100",
      "targetProperty": "hired",
      "targetKey": "workers-postdocs",
      "threshold": 100
    },
    {
      "description": "5 Research Fellows working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-fellows-5",
      "targetProperty": "hired",
      "targetKey": "workers-fellows",
      "threshold": 5
    },
    {
      "description": "25 Research Fellows working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-fellows-25",
      "targetProperty": "hired",
      "targetKey": "workers-fellows",
      "threshold": 25
    },
    {
      "description": "50 Research Fellows working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-fellows-50",
      "targetProperty": "hired",
      "targetKey": "workers-fellows",
      "threshold": 50
    },
    {
      "description": "100 Research Fellows working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-fellows-100",
      "targetProperty": "hired",
      "targetKey": "workers-fellows",
      "threshold": 100
    },
    {
      "description": "5 Staff Scientists working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-permanent-5",
      "targetProperty": "hired",
      "targetKey": "workers-permanent",
      "threshold": 5
    },
    {
      "description": "25 Staff Scientists working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-permanent-25",
      "targetProperty": "hired",
      "targetKey": "workers-permanent",
      "threshold": 25
    },
    {
      "description": "50 Staff Scientists working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-permanent-50",
      "targetProperty": "hired",
      "targetKey": "workers-permanent",
      "threshold": 50
    },
    {
      "description": "100 Staff Scientists working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-permanent-100",
      "targetProperty": "hired",
      "targetKey": "workers-permanent",
      "threshold": 100
    },
    {
      "description": "5 Tenured Professors working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-profs-5",
      "targetProperty": "hired",
      "targetKey": "workers-profs",
      "threshold": 5
    },
    {
      "description": "25 Tenured Professors working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-profs-25",
      "targetProperty": "hired",
      "targetKey": "workers-profs",
      "threshold": 25
    },
    {
      "description": "50 Tenured Professors working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-profs-50",
      "targetProperty": "hired",
      "targetKey": "workers-profs",
      "threshold": 50
    },
    {
      "description": "100 Tenured Professors working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-profs-100",
      "targetProperty": "hired",
      "targetKey": "workers-profs",
      "threshold": 100
    },
    {
      "description": "5 Laureates working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-nobel-5",
      "targetProperty": "hired",
      "targetKey": "workers-nobel",
      "threshold": 5
    },
    {
      "description": "25 Laureates working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-nobel-25",
      "targetProperty": "hired",
      "targetKey": "workers-nobel",
      "threshold": 25
    },
    {
      "description": "50 Laureates working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-nobel-50",
      "targetProperty": "hired",
      "targetKey": "workers-nobel",
      "threshold": 50
    },
    {
      "description": "100 Laureates working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-nobel-100",
      "targetProperty": "hired",
      "targetKey": "workers-nobel",
      "threshold": 100
    },
    {
      "description": "5 Summer Students working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-summies-5",
      "targetProperty": "hired",
      "targetKey": "workers-summies",
      "threshold": 5
    },
    {
      "description": "25 Summer Students working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-summies-25",
      "targetProperty": "hired",
      "targetKey": "workers-summies",
      "threshold": 25
    },
    {
      "description": "50 Summer Students working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-summies-50",
      "targetProperty": "hired",
      "targetKey": "workers-summies",
      "threshold": 50
    },
    {
      "description": "100 Summer Students working for you!",
      "icon": "icon-users",
      "key": "achievement-workers-summies-100",
      "targetProperty": "hired",
      "targetKey": "workers-summies",
      "threshold": 100
    },
    {
      "description": "Your first click!",
      "icon": "icon-click",
      "key": "achievement-clicks-1",
      "threshold": 1,
      "targetKey": "lab",
      "targetProperty": "clicks"
    },
    {
      "description": "100 clicks!",
      "icon": "icon-click",
      "key": "achievement-clicks-100",
      "targetProperty": "clicks",
      "targetKey": "lab",
      "threshold": 100
    },
    {
      "description": "1k clicks!",
      "icon": "icon-click",
      "key": "achievement-clicks-1k",
      "targetProperty": "clicks",
      "targetKey": "lab",
      "threshold": 1000
    },
    {
      "description": "10k clicks!",
      "icon": "icon-click",
      "key": "achievement-clicks-10k",
      "targetProperty": "clicks",
      "targetKey": "lab",
      "threshold": 10000
    },
    {
      "description": "100k clicks!",
      "icon": "icon-click",
      "key": "achievement-clicks-100k",
      "targetProperty": "clicks",
      "targetKey": "lab",
      "threshold": 100000
    },
    {
      "description": "1M clicks!",
      "icon": "icon-click",
      "key": "achievement-clicks-1M",
      "targetProperty": "clicks",
      "targetKey": "lab",
      "threshold": 1000000
    },
    {
      "description": "100 data collected!",
      "icon": "icon-data",
      "key": "achievement-data-collected-100",
      "targetProperty": "dataCollected",
      "targetKey": "lab",
      "threshold": 100
    },
    {
      "description": "10k data collected!",
      "icon": "icon-data",
      "key": "achievement-data-collected-10k",
      "targetProperty": "dataCollected",
      "targetKey": "lab",
      "threshold": 10000
    },
    {
      "description": "1M data collected!",
      "icon": "icon-data",
      "key": "achievement-data-collected-1M",
      "targetProperty": "dataCollected",
      "targetKey": "lab",
      "threshold": 1000000
    },
    {
      "description": "100M data collected!",
      "icon": "icon-data",
      "key": "achievement-data-collected-100M",
      "targetProperty": "dataCollected",
      "targetKey": "lab",
      "threshold": 100000000
    },
    {
      "description": "10G data collected!",
      "icon": "icon-data",
      "key": "achievement-data-collected-10G",
      "targetProperty": "dataCollected",
      "targetKey": "lab",
      "threshold": 10000000000
    },
    {
      "description": "mk 100 funding gathered!",
      "icon": "icon-grant",
      "key": "achievement-funding-collected-100",
      "targetProperty": "moneyCollected",
      "targetKey": "lab",
      "threshold": 100
    },
    {
      "description": "mk 10k funding gathered!",
      "icon": "icon-grant",
      "key": "achievement-funding-collected-10k",
      "targetProperty": "moneyCollected",
      "targetKey": "lab",
      "threshold": 10000
    },
    {
      "description": "mk 1M funding gathered!",
      "icon": "icon-grant",
      "key": "achievement-funding-collected-1M",
      "targetProperty": "moneyCollected",
      "targetKey": "lab",
      "threshold": 1000000
    },
    {
      "description": "mk 100M funding gathered!",
      "icon": "icon-grant",
      "key": "achievement-funding-collected-100M",
      "targetProperty": "moneyCollected",
      "targetKey": "lab",
      "threshold": 100000000
    },
    {
      "description": "mk 10G funding gathered!",
      "icon": "icon-grant",
      "key": "achievement-funding-collected-10G",
      "targetProperty": "moneyCollected",
      "targetKey": "lab",
      "threshold": 10000000000
    },
    {
      "description": "100 data processed!",
      "icon": "icon-drive",
      "key": "achievement-data-processed-100",
      "targetProperty": "dataSpent",
      "targetKey": "lab",
      "threshold": 100
    },
    {
      "description": "10k data processed!",
      "icon": "icon-drive",
      "key": "achievement-data-processed-10k",
      "targetProperty": "dataSpent",
      "targetKey": "lab",
      "threshold": 10000
    },
    {
      "description": "1M data processed!",
      "icon": "icon-drive",
      "key": "achievement-data-processed-1M",
      "targetProperty": "dataSpent",
      "targetKey": "lab",
      "threshold": 1000000
    },
    {
      "description": "100M data processed!",
      "icon": "icon-drive",
      "key": "achievement-data-processed-100M",
      "targetProperty": "dataSpent",
      "targetKey": "lab",
      "threshold": 100000000
    },
    {
      "description": "10G data processed!",
      "icon": "icon-drive",
      "key": "achievement-data-processed-10G",
      "targetProperty": "dataSpent",
      "targetKey": "lab",
      "threshold": 10000000000
    },
    {
      "description": "mk 100 funding spent!",
      "icon": "icon-grant",
      "key": "achievement-funding-spent-100",
      "targetProperty": "moneySpent",
      "targetKey": "lab",
      "threshold": 100
    },
    {
      "description": "mk 10k funding spent!",
      "icon": "icon-grant",
      "key": "achievement-funding-spent-10k",
      "targetProperty": "moneySpent",
      "targetKey": "lab",
      "threshold": 10000
    },
    {
      "description": "mk 1M funding spent!",
      "icon": "icon-grant",
      "key": "achievement-funding-spent-1M",
      "targetProperty": "moneySpent",
      "targetKey": "lab",
      "threshold": 1000000
    },
    {
      "description": "mk 100M funding spent!",
      "icon": "icon-grant",
      "key": "achievement-funding-spent-100M",
      "targetProperty": "moneySpent",
      "targetKey": "lab",
      "threshold": 100000000
    },
    {
      "description": "mk 10G funding spent!",
      "icon": "icon-grant",
      "key": "achievement-funding-spent-10G",
      "targetProperty": "moneySpent",
      "targetKey": "lab",
      "threshold": 10000000000
    }
  ],
  "info": {
    "html/detector.html": "\n<p>A detector is a layered instrument for reading invisible traffic. Something happens at the centre — a decay, a cosmic stray, a collision — and each shell is built to notice a different kind of leftover.</p>\n<figure class=\"info-figure\"><svg viewBox=\"0 0 240 240\" width=\"240\" height=\"240\" aria-hidden=\"true\">\n  <circle cx=\"120\" cy=\"120\" r=\"20\" fill=\"none\" stroke=\"#E8C47A\" stroke-width=\"3\"/>\n  <circle cx=\"120\" cy=\"120\" r=\"44\" fill=\"none\" stroke=\"#8EF0C8\" stroke-width=\"8\"/>\n  <circle cx=\"120\" cy=\"120\" r=\"70\" fill=\"none\" stroke=\"#D6E87A\" stroke-width=\"10\"/>\n  <circle cx=\"120\" cy=\"120\" r=\"92\" fill=\"none\" stroke=\"#9BB0FF\" stroke-width=\"6\"/>\n  <circle cx=\"120\" cy=\"120\" r=\"108\" fill=\"none\" stroke=\"#C45C3E\" stroke-width=\"8\"/>\n</svg><figcaption>Layers of the chamber, from the inner tracker out to the muon shell.</figcaption></figure>\n<section data-min-level=\"1\">\n<h3>Inner tracker</h3>\n<p>Fine sensors closest to the beam reconstruct curved paths. Charge and momentum are inferred from how sharply a track bends in the magnetic field.</p>\n<h3>Electromagnetic calorimeter</h3>\n<p>Electrons and photons dump their energy in a dense, bright layer. The size of that shower is a measure of energy.</p>\n<h3>Hadronic calorimeter</h3>\n<p>Protons, neutrons and other composites made of quarks travel farther before they stop. This thicker shell catches them.</p>\n<h3>Magnet</h3>\n<p>A strong field bends charged particles. Higher momentum means a gentler curve; opposite charges curve opposite ways.</p>\n<h3>Muon shell</h3>\n<p>Muons slip through metres of material. The outer chambers exist because almost nothing else arrives there still intact.</p>\n</section>\n",
    "html/CPV.html": "<section data-min-level=\"1\"><h3>A cracked mirror</h3><p>Physics likes mirrors: swap left for right, or matter for antimatter, and most equations barely notice. Charge-parity symmetry, or CP, is one of those mirrors. Experiments found that it is not perfect. A handful of decays prefer one side of the glass.</p></section><section data-min-level=\"5\"><h3>Why it matters</h3><p>The early universe should have made matter and antimatter in nearly equal amounts. They would have annihilated, leaving light and very little leftover world. The fact that we are here suggests some process treated the two unequally. CP violation is one of the conditions required for that imbalance.</p></section><section data-min-level=\"10\"><h3>Neutral mesons</h3><p>The first clear crack appeared in the decays of neutral kaons: particles that can oscillate into their own antiparticles. Later work found the same kind of imbalance in B mesons, and with greater strength. The Standard Model can accommodate this through a phase in how quarks mix, but it is not enough, on its own, to explain the universe we see.</p></section><section data-min-level=\"15\"><h3>Still open</h3><p>Today the search continues in rare decays and in the lepton sector. If a larger source of CP violation exists, it will show as a departure from the predicted angles and rates — a new wrinkle in the ripple.</p></section><section data-min-level=\"20\"><h3>Reading on</h3><p>The phenomenon is now textbook physics, and also unfinished business. Each more precise measurement tightens the room in which a new interaction could still hide.</p></section>",
    "html/Jpsi.html": "<section data-min-level=\"1\"><h3>A narrow surprise</h3><p>The J/ψ is a bound state of a charm quark and a charm antiquark. It appeared as a strikingly narrow peak in mass spectra — so narrow that it announced a new, heavy quark whose decays were temporarily bottled up by the strong force.</p></section><figure class=\"info-figure\"><svg viewBox=\"0 0 240 120\" width=\"240\" height=\"120\" aria-hidden=\"true\">\n  <circle cx=\"90\" cy=\"60\" r=\"28\" fill=\"none\" stroke=\"#E8C47A\" stroke-width=\"4\"/>\n  <circle cx=\"150\" cy=\"60\" r=\"28\" fill=\"none\" stroke=\"#79E4D8\" stroke-width=\"4\"/>\n  <circle cx=\"120\" cy=\"60\" r=\"8\" fill=\"#E8C47A\"/>\n</svg><figcaption>A charm quark and its antiquark held in a brief partnership.</figcaption></figure><section data-min-level=\"5\"><h3>November Revolution</h3><p>Two groups reported the particle in November 1974, independently. The discovery forced a rewrite of the quark story and made the idea of a second generation of heavy quarks impossible to ignore. Charm had been guessed at; the J/ψ made it visible.</p></section>",
    "html/tau.html": "<section data-min-level=\"1\"><h3>A third lepton</h3><p>The tau is a charged lepton, like the electron and the muon, but more than three thousand times heavier than the electron. It lives only a fraction of a picosecond and then decays, often into a spray of lighter particles.</p></section><section data-min-level=\"5\"><h3>A complete trio</h3><p>Its discovery in the mid-1970s completed a third generation of leptons, later matched by the tau neutrino. A third generation was not required by the simplest version of the theory at the time. Nature simply had one.</p></section>",
    "html/b.html": "<section data-min-level=\"1\"><h3>Beauty</h3><p>The beauty — or bottom — quark is the fifth quark to be established. It is heavier than charm and lives long enough, in its bound states, for delicate measurements of mixing and rare decays.</p></section><figure class=\"info-figure\"><svg viewBox=\"0 0 200 160\" width=\"200\" height=\"160\" aria-hidden=\"true\">\n  <ellipse cx=\"100\" cy=\"90\" rx=\"46\" ry=\"52\" fill=\"none\" stroke=\"#6ea8ff\" stroke-width=\"4\"/>\n  <circle cx=\"100\" cy=\"84\" r=\"14\" fill=\"#6ea8ff\"/>\n</svg><figcaption>A heavy quark, slower to decay, richer to study.</figcaption></figure><section data-min-level=\"5\"><h3>A doorway</h3><p>Bound states that carry beauty became laboratories for CP violation and for hunting decays the Standard Model barely allows. Many later discoveries in flavour physics are, at heart, a closer look at this quark.</p></section>",
    "html/gluons.html": "<section data-min-level=\"1\"><h3>The glue</h3><p>Gluons carry the strong force. Unlike photons, they also carry the charge they transmit, so they can couple to one another. That self-interaction is why the strong force grows at long distance and confines quarks inside hadrons.</p></section><section data-min-level=\"1\"><h3>Jets</h3><p>Free gluons are not seen in isolation. What you see in a detector is a jet: a collimated spray of hadrons, the visible stand-in for a quark or gluon that was struck hard and then dressed itself in more quarks as it flew.</p></section>",
    "html/weak.html": "<section data-min-level=\"1\"><h3>W and Z</h3><p>The W and Z bosons are the massive carriers of the weak interaction, the force behind radioactive beta decay and many flavour-changing processes. Because they are heavy, they were out of reach until accelerators could put enough energy into a collision to create them.</p>\n<p>They were first observed in proton–antiproton collisions in 1983. The discovery confirmed a central piece of electroweak theory, and the work on the accelerator and the experiment was recognised by a Nobel Prize the following year.</p></section><figure class=\"info-figure\"><svg viewBox=\"0 0 240 120\" width=\"240\" height=\"120\" aria-hidden=\"true\">\n  <circle cx=\"88\" cy=\"60\" r=\"30\" fill=\"none\" stroke=\"#FFB34A\" stroke-width=\"4\"/>\n  <circle cx=\"152\" cy=\"60\" r=\"30\" fill=\"none\" stroke=\"#FF6B6B\" stroke-width=\"4\"/>\n  <text x=\"88\" y=\"66\" text-anchor=\"middle\" fill=\"#FFB34A\" font-size=\"22\" font-family=\"sans-serif\">W</text>\n  <text x=\"152\" y=\"66\" text-anchor=\"middle\" fill=\"#FF6B6B\" font-size=\"22\" font-family=\"sans-serif\">Z</text>\n</svg><figcaption>Two heavy messengers of a single electroweak force.</figcaption></figure>",
    "html/top.html": "<section data-min-level=\"1\"><h3>The top quark</h3><p>The top quark is the heaviest known elementary particle, about as heavy as a whole gold nucleus packed into a pointlike fermion. It decays so quickly that it does not form bound states. That makes it a clean, if demanding, object: you reconstruct it from its children, not from a lingering meson.</p>\n<p>It was established in proton–antiproton collisions in 1995, after a long hunt that followed the discovery of beauty. Its large mass also makes it a sensitive probe of the Higgs field; the two are tightly linked in the theory.</p></section>",
    "html/BBbar.html": "<section data-min-level=\"1\"><h3>B oscillation</h3><p>A neutral B meson can turn into its antiparticle and back again as it travels. The oscillation is a quantum interference effect, and the rate of that beating is a precise number the theory has to get right.</p>\n<p>Specialised B-factory colliders, and later a dedicated beauty spectrometer on a high-energy ring, made the effect a workhorse of flavour physics rather than a rumour.</p></section>",
    "html/H.html": "<section data-min-level=\"1\"><h3>A field, and a boson</h3><p>The Higgs mechanism is a way for a gauge theory to give mass to W and Z bosons without spoiling the symmetries that make the theory consistent. The leftover ripple of that field is a scalar particle: the Higgs boson.</p></section><section data-min-level=\"5\"><h3>A shallow valley</h3><p>The field settles away from zero, like a ball that rolls off a hill into a circular valley. What we call mass is the amount of resistance other particles feel as they move through that settled field. Photons do not couple to it; they stay massless.</p></section><figure class=\"info-figure\"><svg viewBox=\"0 0 260 140\" width=\"260\" height=\"140\" aria-hidden=\"true\">\n  <path d=\"M20 100c30-80 60-80 80 0 20-80 50-80 80 0 20-80 50-80 60 0\" fill=\"none\" stroke=\"#E8C47A\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n  <circle cx=\"100\" cy=\"100\" r=\"7\" fill=\"#79E4D8\"/>\n</svg><figcaption>A sketch of a symmetry-breaking valley, not a measured plot.</figcaption></figure><section data-min-level=\"10\"><h3>The hunt</h3><p>For decades the boson was a missing piece with a wide open mass range. Experiments narrowed that window by exclusion, then by looking for decays into photons, Z bosons, and later fermions.</p></section><section data-min-level=\"15\"><h3>Found</h3><p>In 2012 two independent general-purpose experiments on a high-energy hadron collider announced a new particle near 125 GeV, consistent with a Higgs boson. Later measurements have tested its couplings; so far they track the Standard Model with remarkable stubbornness.</p></section><section data-min-level=\"20\"><h3>Still a beginning</h3><p>Whether this is the only scalar, and whether its potential hides more structure, remains an open experimental question. The chamber is not finished with it.</p></section>",
    "html/Dstar_s.html": "<section data-min-level=\"1\"><h3>D*s⁻</h3><p>The D*s⁻ is an excited meson built from charm and strange quarks. Excited states like this test how well we understand the spectrum of heavy-light bound systems — the hadron equivalent of finding a new line in an atomic series.</p><p>A clear observation of this state added a named rung to that ladder and gave spectroscopists another mass and width to hold against their models.</p></section>",
    "html/Xi_b.html": "<section data-min-level=\"1\"><h3>Beauty baryons</h3><p>The Ξb′⁻ and Ξb*⁻ are baryons that carry beauty, strangeness and a down quark in different spin arrangements. They were unexpected neighbours in a family of cascade baryons, spotted as two close peaks in a mass spectrum.</p><p>Finding them was a reminder that the catalogue of heavy baryons is still being filled in, one quiet bump at a time.</p></section>"
  }
};
