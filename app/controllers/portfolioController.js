import { PortfolioModel } from "../models/portfolioModel.js";

export class PortfolioController {
    async loadPortfolio() {
        const response = await fetch("data/portfolio.json");

        if (!response.ok) {
            throw new Error("Unable to load portfolio data");
        }

        const data = await response.json();

        return new PortfolioModel(data);
    }
}