import { Button } from './shared/ui/Button'
import { Search  } from 'lucide-react';

function App() {
  
  return (
    <>
    <Button color="primary" >
      Send
      </Button>
    

      {/* Secondary button */}
      <Button color="secondary" >
        Secondary Button
      </Button>


      {/* Outline button */}
      <Button color="outline" >
        Outline Button
      </Button>

      {/* Transparent button */}
      <Button color="transparent">
        Transparent Button
      </Button>

      {/* Circle button */}
      <Button  circle color="primary" aria-label="Search">
       <Search size={20}/>
      </Button>

      {/* CTA button */}
      <Button color="primary" cta>
        Call To Action
      </Button>

      {/* Disabled button */}
      <Button color="disabled" disabled>
        Disabled
      </Button>

      {/* Loading button */}
      <Button color="primary" loading>
        Loading
      </Button>

    </>
  )
}

export default App
