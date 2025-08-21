type ActivitySlots = {
	morning: string;
	afternoon: string;
	evening: string;
};
export interface AnimalsInfo {
	id: string;
	title: string;
	description: string;
	content: string;
	imageUrl: string;
	activities: ActivitySlots;
}

export const mockedInfo: AnimalsInfo[] = [
	{
		id: "1",
		title: "Penguins",
		description: "Flightless birds perfectly adapted to aquatic life",
		content: `Fun facts: - Exceptional Divers: Some, like the Gentoo penguin, reach speeds up to 22 mph. - Social Creatures: They live in large colonies with strong social bonds. - Dedicated Parents: Both males and females share egg incubation and feeding duties. - Lifespan: Wild penguins usually live 15–20 years.`,
		imageUrl:
			"https://cdn.pixabay.com/photo/2024/05/09/22/54/penguin-8751952_1280.jpg",
		activities: {
			morning: "Penguins are diving and catching fish 🐟",
			afternoon: "Penguins are socializing in the colony 🐧",
			evening: "Penguins are resting after a long day 🌙",
		},
	},
	{
		id: "2",
		title: "Tigers",
		description: "The largest cats in the world with unique stripe patterns",
		content: `Fun facts: - Unique Stripes: Each tiger has a stripe pattern as unique as a human fingerprint. - Powerful Swimmers: Tigers love water and are excellent swimmers. - Loud Roar: A tiger's roar can be heard up to 3 km away. - Conservation: Sadly, fewer than 4,000 remain in the wild.`,
		imageUrl:
			"https://cdn.pixabay.com/photo/2022/05/04/12/17/bengal-tiger-7173836_1280.jpg",
		activities: {
			morning: "Tigers are patrolling their territory 🐾",
			afternoon: "Tigers are resting in the shade 😴",
			evening: "Tigers are hunting for prey 🦌",
		},
	},
	{
		id: "3",
		title: "Pandas",
		description: "Beloved for their black-and-white fur and bamboo diet",
		content: `Fun facts: - Bamboo Diet: 99% of their diet is bamboo. - Thumb like Wrist Bone: Special bone works like a thumb to grip bamboo. - Cubs: Newborn pandas are tiny, about the size of a stick of butter! - Conservation: No longer endangered, but still vulnerable.`,
		imageUrl:
			"https://cdn.pixabay.com/photo/2018/12/05/13/41/panda-3857754_1280.jpg",
		activities: {
			morning: "Pandas are munching on fresh bamboo 🎍",
			afternoon: "Pandas are climbing trees 🐼",
			evening: "Pandas are sleeping peacefully 😴",
		},
	},
	{
		id: "4",
		title: "Alpacas",
		description: "Friendly South American camelids with soft wool",
		content: `Fun facts: - Soft Wool: Alpacas have very soft fleece. - Social Animals: They live in herds. - Communicate: They hum to each other. - Lifespan: Usually 15–20 years.`,
		imageUrl:
			"https://cdn.pixabay.com/photo/2016/02/10/08/59/alpaca-1191300_1280.jpg",
		activities: {
			afternoon: "Alpacas are socializing with their herd 🦙",
			evening: "Alpacas are resting peacefully 🌙",
		},
	},
	{
		id: "5",
		title: "Bunnies",
		description: "Small mammals with long ears and a love for carrots",
		content: `Fun facts: - Hopping: Bunnies hop to get around. - Herbivores: They eat mostly plants. - Digging: Bunnies dig burrows. - Lifespan: Usually 8–12 years.`,
		imageUrl:
			"https://cdn.pixabay.com/photo/2016/05/29/12/57/rabbit-1422882_1280.jpg",
		activities: {
			morning: "Bunnies are nibbling on fresh grass 🥬",
			evening: "Bunnies are resting in their burrows 🌙",
		},
	},
	{
		id: "6",
		title: "Koalas",
		description: "Marsupials from Australia that love eucalyptus leaves",
		content: `Fun facts: - Sleepy: Koalas sleep up to 18 hours a day. - Eucalyptus: Their diet consists mainly of eucalyptus leaves. - Climbing: Excellent climbers. - Lifespan: Usually 10–15 years.`,
		imageUrl:
			"https://cdn.pixabay.com/photo/2022/10/24/17/03/koala-7543922_1280.jpg",
		activities: {
			morning: "Koalas are slowly climbing trees 🌳",
			afternoon: "Koalas are munching on eucalyptus leaves 🍃",
		},
	},
];
