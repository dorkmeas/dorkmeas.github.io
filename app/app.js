import { PortfolioController } from "./controllers/portfolioController.js";

export async function initializeApp() {
    const controller = new PortfolioController();
    return await controller.loadPortfolio();
}

