import { heroesApi } from "../api/hero.api"
import type { SummaryResponse } from "../interfaces/summary.response";

export const getSummary = async () => {

    const {data} = await heroesApi.get<SummaryResponse>('/summary');

    return data
}