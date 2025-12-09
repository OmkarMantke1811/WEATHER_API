-- CreateTable
CREATE TABLE "cityWeather" (
    "id" SERIAL NOT NULL,
    "city" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "currentTemp" DOUBLE PRECISION NOT NULL,
    "forecast" JSONB NOT NULL,
    "fetchedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "cityWeather_pkey" PRIMARY KEY ("id")
);
