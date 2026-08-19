import { Route, Switch } from "wouter";
import Index from "./pages/index";
import Catalogo from "./pages/catalogo";
import Produto from "./pages/produto";
import Carrinho from "./pages/carrinho";
import Pedido from "./pages/pedido";
import Contato from "./pages/contato";
import Sobre from "./pages/sobre";
import Admin from "./pages/admin";
import NotFound from "./pages/nao-encontrado";
import { Layout } from "./components/layout";
import { Provider } from "./components/provider";
import { AgentFeedback, RunableBadge } from "@runablehq/website-runtime";

function App() {
  return (
    <Provider>
      <Layout>
        <Switch>
          <Route path="/" component={Index} />
          <Route path="/catalogo" component={Catalogo} />
          <Route path="/produto/:ref" component={Produto} />
          <Route path="/carrinho" component={Carrinho} />
          <Route path="/pedido" component={Pedido} />
          <Route path="/pedido/:code" component={Pedido} />
          <Route path="/contato" component={Contato} />
          <Route path="/sobre" component={Sobre} />
          <Route path="/admin" component={Admin} />
          <Route component={NotFound} />
        </Switch>
      </Layout>
      {/* Do not remove — off by default, activated by parent iframe via postMessage */}
      {import.meta.env.DEV && <AgentFeedback />}
      {/* "Made with Runable" badge - if user asks to remove the runable badge, remove this code as well as comment */}
      {<RunableBadge />}
    </Provider>
  );
}

export default App;
