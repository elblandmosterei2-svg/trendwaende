CREATE TABLE `orders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`stripeSessionId` varchar(255) NOT NULL,
	`stripePaymentIntentId` varchar(255),
	`customerEmail` varchar(320) NOT NULL,
	`customerName` varchar(255) NOT NULL DEFAULT '',
	`shippingAddress` text,
	`items` text NOT NULL DEFAULT ('[]'),
	`totalCents` int NOT NULL DEFAULT 0,
	`status` enum('pending','paid','printed','shipped') NOT NULL DEFAULT 'pending',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `orders_id` PRIMARY KEY(`id`),
	CONSTRAINT `orders_stripeSessionId_unique` UNIQUE(`stripeSessionId`)
);
