# Open Source

Catálogo de los proyectos open source de [asancheza](https://github.com/asancheza), con una estética cercana a Linear: tipografía grande, fondos sobrios, separadores finos, temas claro y oscuro, y secciones amplias con demos en primer plano.

**[Explorar el catálogo](https://alejandrosanchezacosta.com/opensource/)**

| Proyecto | Descripción | Web | Código |
| --- | --- | --- | --- |
| Kube HEC | Forwarder optimizado de logs a Splunk. | [Web](https://alejandrosanchezacosta.com/kube-hec/) | [GitHub](https://github.com/asancheza/kube-hec) |
| Kube Commander | Gestión de múltiples clusters de Kubernetes. | [Web](https://alejandrosanchezacosta.com/kube-commander/) | [GitHub](https://github.com/asancheza/kube-commander) |
| KubeGraph | Visualización gráfica de recursos y dependencias de Kubernetes. | [Web](https://alejandrosanchezacosta.com/kubegraph/) | [GitHub](https://github.com/asancheza/kubegraph) |
| CloudTidy | Limpieza de recursos en múltiples clouds. | [Web](https://alejandrosanchezacosta.com/cloudtidy/) | [GitHub](https://github.com/asancheza/cloudtidy) |
| Cloud Dojo | Simulador de laboratorios Cloud. | [Web](https://alejandrosanchezacosta.com/cloud-dojo/) | [GitHub](https://github.com/asancheza/cloud-dojo) |
| ArgoRun | Ejecución de workflows de Argo. | [Web](https://alejandrosanchezacosta.com/argorun/) | [GitHub](https://github.com/asancheza/argorun) |
| AgentDeck | Ejecución de agentes de IA en múltiples terminales compartiendo contexto. | [Web](https://alejandrosanchezacosta.com/agentdeck/) | [GitHub](https://github.com/asancheza/agentdeck) |
| Git Friendly | Para tener commits más bonitos y estructurados. | [Web](https://alejandrosanchezacosta.com/git-friendly/) | [GitHub](https://github.com/asancheza/git-friendly) |
| Podtui | Interfaz de terminal para gestionar contenedores Podman. | [Web](https://alejandrosanchezacosta.com/podtui/) | [GitHub](https://github.com/asancheza/podtui) |
| Agent Harbor | Control plane ligero para agentes, con sandboxes aislados, archivos persistentes y auto-sleep. | [Web](https://alejandrosanchezacosta.com/agent-harbor/) | [GitHub](https://github.com/asancheza/agent-harbor) |

## Desarrollo local

Sitio estático sin dependencias ni compilación. Desde la raíz del repositorio:

```sh
python3 -m http.server 8000
```

Abre <http://localhost:8000>. Los proyectos, imágenes estáticas y enlaces funcionan sin JavaScript; JavaScript añade filtros por categoría, cambio de tema y reproducción de GIFs visibles. El tema inicial respeta la preferencia del sistema y el cambio manual dura hasta recargar la página.

## Demos

Cada proyecto tiene una vista previa amplia. Kube Commander, KubeGraph y ArgoRun utilizan sus grabaciones publicadas, enlazadas desde sus webs originales. Los otros siete GIFs son recorridos grabados de las webs públicas de los proyectos (en CloudTidy, de su simulador web con datos sintéticos), no grabaciones de aplicaciones ejecutándose contra infraestructura real. Cada vista previa indica su procedencia.

Los GIFs locales están en `media/`, junto con un PNG estático del inicio de cada recorrido. Las animaciones solo se cargan cuando entran en pantalla, se pueden pausar y respetan `prefers-reduced-motion`. Sin JavaScript se muestran las imágenes estáticas.

## Publicación

GitHub Pages publica la raíz de la rama `main`. El archivo `.nojekyll` permite servir los archivos directamente.

El dominio `alejandrosanchezacosta.com` está configurado en el sitio principal `asancheza/asancheza.github.io`. Este sitio de proyecto hereda el dominio y se publica en `/opensource/`. No añadas un archivo `CNAME` aquí: el dominio pertenece al sitio principal. Los recursos locales usan rutas relativas para funcionar bajo esa subruta.

## Contribuir

Para actualizar el catálogo, modifica las secciones de `index.html` y la tabla de este README. Puedes proponer cambios mediante un issue o pull request. Para reportar problemas o contribuir a una herramienta, utiliza el repositorio de ese proyecto.

## Licencia

El código de este catálogo se distribuye bajo la [licencia MIT](LICENSE). No incluye el código de las herramientas enlazadas: cada proyecto conserva su propia licencia.
