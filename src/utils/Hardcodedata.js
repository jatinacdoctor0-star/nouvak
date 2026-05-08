export const profiledata = [
  {
    image: require('../assets/Images/priofleassetrs/notification.png'),
    label: 'Notification',
    rightArrow: require('../assets/Images/rightArrow.png'),
    screenname: 'Notification',
  },
  {
    image: require('../assets/Images/priofleassetrs/myrequest.png'),
    label: 'My Bookings',
    rightArrow: require('../assets/Images/rightArrow.png'),
    screenname: '',
  },
  {
    image: require('../assets/Images/priofleassetrs/myrequest.png'),
    label: 'My Requests',
    rightArrow: require('../assets/Images/rightArrow.png'),
    screenname: '',
  },
  {
    image: require('../assets/Images/priofleassetrs/maddress.png'),
    label: 'Manage Address',
    rightArrow: require('../assets/Images/rightArrow.png'),
    screenname: 'manageaddress',
  },
  // {
  //   image: require('../assets/Images/priofleassetrs/AMC.png'),
  //   label: 'Annual Maintenance Contract',
  //   rightArrow: require('../assets/Images/rightArrow.png'),
  //   screenname: '',
  // },
  // {
  //   image: require('../assets/Images/priofleassetrs/Paynow.png'),
  //   label: 'Pay Now',
  //   rightArrow: require('../assets/Images/rightArrow.png'),
  //   screenname: '',
  // },
  {
    image: require('../assets/Images/priofleassetrs/Rateus.png'),
    label: 'Rate Us',
    rightArrow: require('../assets/Images/rightArrow.png'),
    screenname: '',
  },
  {
    image: require('../assets/Images/priofleassetrs/Help.png'),
    label: 'Help',
    rightArrow: require('../assets/Images/rightArrow.png'),
    screenname: 'Help',
  },
  {
    image: require('../assets/Images/priofleassetrs/Logout.png'),
    label: 'Log Out',
    rightArrow: require('../assets/Images/rightArrow.png'),
    screenname: 'logout',
  },
];
export const descriptionData = [
  {
    image: require('../assets/Images/Cooling.png'),
    title: 'Enhanced Cooling Efficiency',
    description:
      'Ensures optimal performance, reducing cooling time and electricity consumption.',
  },
  {
    image: require('../assets/Images/Cooling.png'),
    title: 'Extended AC Lifespan ',
    description:
      'Regular maintenance prevents breakdowns and prolongs the life of your AC unit.',
  },
  {
    image: require('../assets/Images/Cooling.png'),
    title: 'Improved Air Quality',
    description:
      'Removes dirt, dust, and bacteria buildup, ensuring cleaner and healthier air circulation.',
  },
  {
    image: require('../assets/Images/Cooling.png'),
    title: 'Prevents Costly Repairs',
    description:
      'Early detection of issues helps avoid major repair costs in the future.',
  },
  {
    image: require('../assets/Images/Cooling.png'),
    title: 'Consistent Performance ',
    description:
      'Keeps the AC running smoothly, avoiding sudden failures during peak summer months.',
  },
];

export const TypeOfOption = [
  {
    label: 'Residential',
  },
  {
    label: 'Commercial',
  },
];
export const GenderData = [
  {
    label: 'Male',
  },
  {
    label: 'Female',
  },
  {
    label: 'Other',
  },
];
export const BoilerData = [
  {
    label: 'Combi',
  },
  {
    label: 'System',
  },
  {
    label: 'Conventional',
  },
  {
    label: 'Electric',
  },
];
export const BoilerTechnologyData = [
  {
    label: 'Conventional',
  },
  {
    label: 'Condensing',
  },
  {
    label: 'Non -Condensing',
  },
  {
    label: 'Combi',
  },
  {
    label: 'System',
  },
  {
    label: 'Steam',
  },
  {
    label: 'Hot Water',
  },
];
export const ageOfBoiler = [
  {
    label: '0-1 year',
  },
  {
    label: '1-3 years',
  },
  {
    label: '3-5 years',
  },
  {
    label: '5+ years',
  },
];
export const BoilerCondition = [
  {
    label: 'Bad',
  },
  {
    label: 'Average',
  },
  {
    label: 'Good',
  },
  {
    label: 'Very Good',
  },
  {
    label: 'Working',
  },
  {
    label: 'Non-working',
  },
];
export const qty = [
  {
    label: 1,
  },
  {
    label: 2,
  },
  {
    label: 3,
  },
  {
    label: 4,
  },
  {
    label: 5,
  },
  {
    label: 6,
  },
  {
    label: 7,
  },
  {
    label: 8,
  },
  {
    label: 9,
  },
  {
    label: 10,
  },
];
export const ServicesdData = [
  {
    _id: '69cd3cb14329a463784f5c63',
    name: 'AC',
    iconUrl:
      'https://res.cloudinary.com/dfdszaroc/image/upload/v1775042145/Frame_6_y6uzk9.png',
    position: 1,
    actionType: 'API',
    actionValue: '/api/v1/ac/services',
    service: null,
    children: [
      {
        _id: '69cd3d264329a463784f5c65',
        name: 'Wall Mount',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775041972/Frame_6-4_z1xhjr.png',
        position: 1,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
      {
        _id: '69cd414e4329a463784f5c67',
        name: 'Floor Mount',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775041972/Frame_6_vaamhr.png',
        position: 1,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
      {
        _id: '69cd416f4329a463784f5c69',
        name: 'Cassette',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775041972/Frame_6-1_wff3fl.png',
        position: 1,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
      {
        _id: '69cd41984329a463784f5c6b',
        name: 'Ducted',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775041972/Frame_6-2_er0xna.png',
        position: 1,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
      {
        _id: '69cd41b14329a463784f5c6d',
        name: 'Concealed',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775041972/Frame_6-3_qpphqw.png',
        position: 1,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
    ],
  },

  {
    _id: '69cd43534329a463784f5c77',
    name: 'Heat pump (water to air)',
    iconUrl:
      'https://res.cloudinary.com/dfdszaroc/image/upload/v1775042552/Frame_6-1_rzvnkh.png',
    position: 2,
    actionType: 'API',
    actionValue: '/api/v1/ac/services',
    service: null,
    children: [
      {
        _id: '69cd447f4329a463784f5c7d',
        name: 'Hot Water Tank',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775042553/Frame_6-2_od6dsw.png',
        position: 2,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
      {
        _id: '69cd44564329a463784f5c7b',
        name: 'Out Door',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775042552/Frame_6-1_rzvnkh.png',
        position: 2,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
      {
        _id: '69cd43994329a463784f5c79',
        name: 'Radiator',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775042598/Frame_6_ocof57.png',
        position: 2,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
    ],
  },

  {
    _id: '69cd42044329a463784f5c6f',
    name: 'Heat Pump (Air to Air)',
    iconUrl:
      'https://res.cloudinary.com/dfdszaroc/image/upload/v1775042552/Frame_6-1_rzvnkh.png',
    position: 2,
    actionType: 'API',
    actionValue: '/api/v1/ac/services',
    service: null,
    children: [
      {
        _id: '69cd43214329a463784f5c75',
        name: 'Hot Water Tank',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775042553/Frame_6-2_od6dsw.png',
        position: 2,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
      {
        _id: '69cd42f54329a463784f5c73',
        name: 'Out Door',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775042552/Frame_6-1_rzvnkh.png',
        position: 2,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
      {
        _id: '69cd42bf4329a463784f5c71',
        name: 'Radiator',
        iconUrl:
          'https://res.cloudinary.com/dfdszaroc/image/upload/v1775042598/Frame_6_ocof57.png',
        position: 2,
        actionType: 'API',
        actionValue: '/api/v1/ac/services',
        service: null,
      },
    ],
  },
];
