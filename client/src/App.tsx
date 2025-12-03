import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import LoadingScreen from "@/components/LoadingScreen";
import SecondLoadingScreen from "@/components/SecondLoadingScreen";
import Home from "@/pages/Home";
import HeroDossier from "@/pages/HeroDossier";
import MiniGame from "@/pages/MiniGame";
import Birthday from "@/pages/Birthday";
import MissionComplete from "@/pages/MissionComplete";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LoadingScreen} />
      <Route path="/home" component={Home} />
      <Route path="/choice-loading" component={SecondLoadingScreen} />
      <Route path="/dossier" component={HeroDossier} />
      <Route path="/minigame" component={MiniGame} />
      <Route path="/birthday" component={Birthday} />
      <Route path="/mission-complete" component={MissionComplete} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
