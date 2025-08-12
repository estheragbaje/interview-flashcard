import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Dialog,
  Field,
  Heading,
  HStack,
  IconButton,
  Portal,
  Stack,
  Text,
  Textarea,
  VStack
} from '@chakra-ui/react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  RotateCcwIcon,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';

// Sample interview questions - you can expand this array
const initialFlashcards = [
  {
    id: 1,
    question:
      'What is the difference between let, const, and var in JavaScript?',
    answer:
      'var is function-scoped and can be redeclared, let is block-scoped and can be reassigned but not redeclared, const is block-scoped and cannot be reassigned or redeclared. const must be initialized when declared.',
  },
  {
    id: 2,
    question: 'Explain the concept of closures in JavaScript.',
    answer:
      "A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has returned. It gives you access to an outer function's scope from an inner function.",
  },
  {
    id: 3,
    question: 'What is the Virtual DOM in React?',
    answer:
      'The Virtual DOM is a JavaScript representation of the real DOM. React uses it to optimize updates by comparing the virtual DOM with the previous version (diffing) and only updating the parts that have changed (reconciliation).',
  },
  {
    id: 4,
    question: 'What are React Hooks?',
    answer:
      'Hooks are functions that let you use state and other React features in functional components. Common hooks include useState, useEffect, useContext, useReducer, and useMemo.',
  },
  {
    id: 5,
    question:
      'Explain the difference between synchronous and asynchronous programming.',
    answer:
      'Synchronous programming executes code sequentially, blocking until each operation completes. Asynchronous programming allows code to run without blocking, using callbacks, promises, or async/await to handle operations that take time.',
  },
  {
    id: 6,
    question: 'What is the purpose of useEffect in React?',
    answer:
      'useEffect is a Hook that lets you perform side effects in functional components. It serves the same purpose as componentDidMount, componentDidUpdate, and componentWillUnmount combined in class components.',
  },
];

function App() {
  const [flashcards, setFlashcards] = useState(initialFlashcards);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');
  const [newAnswer, setNewAnswer] = useState('');

  const currentCard = flashcards[currentIndex];

  const addNewCard = useCallback(() => {
    if (newQuestion.trim() && newAnswer.trim()) {
      const newCard = {
        id: Math.max(...flashcards.map((card) => card.id)) + 1,
        question: newQuestion.trim(),
        answer: newAnswer.trim(),
      };
      setFlashcards((prevCards) => [...prevCards, newCard]);
      setNewQuestion('');
      setNewAnswer('');
      setIsAddModalOpen(false);
    }
  }, [newQuestion, newAnswer, flashcards]);

  const nextCard = useCallback(() => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  }, [currentIndex, flashcards.length]);

  const prevCard = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  }, [currentIndex]);

  const resetCards = useCallback(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, []);

  const flipCard = useCallback(() => {
    setIsFlipped(!isFlipped);
  }, [isFlipped]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (showAll || isAddModalOpen) return;

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault();
          prevCard();
          break;
        case 'ArrowRight':
          event.preventDefault();
          nextCard();
          break;
        case ' ':
        case 'Enter':
          event.preventDefault();
          flipCard();
          break;
        case 'r':
        case 'R':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            resetCards();
          }
          break;
        case 'n':
        case 'N':
          if (event.ctrlKey || event.metaKey) {
            event.preventDefault();
            setIsAddModalOpen(true);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [showAll, isAddModalOpen, prevCard, nextCard, flipCard, resetCards]);

  if (showAll) {
    return (
      <Container maxW='container.lg' py='8'>
        <VStack gap='6' align='stretch'>
          <HStack justify='space-between' align='center' wrap='wrap' gap='4'>
            <Heading size='lg' color='blue.solid'>
              Interview Flashcards ({flashcards.length} total)
            </Heading>
            <HStack gap='2'>
              <Button
                colorPalette='green'
                size='sm'
                onClick={() => setIsAddModalOpen(true)}
              >
                <PlusIcon />
                Add New Card
              </Button>
              <Button variant='outline' onClick={() => setShowAll(false)}>
                Back to Practice
              </Button>
            </HStack>
          </HStack>

          <VStack gap='4' align='stretch'>
            {flashcards.map((card, index) => (
              <Card.Root key={card.id} variant='outline'>
                <Card.Body>
                  <VStack align='stretch' gap='3'>
                    <HStack justify='space-between'>
                      <Badge colorPalette='blue' size='sm'>
                        Question {index + 1}
                      </Badge>
                    </HStack>
                    <Text fontWeight='semibold' color='fg'>
                      {card.question}
                    </Text>
                    <Box
                      p='4'
                      bg='bg.subtle'
                      rounded='md'
                      border='1px solid'
                      borderColor='border.muted'
                    >
                      <Text color='fg.muted' lineHeight='tall'>
                        {card.answer}
                      </Text>
                    </Box>
                  </VStack>
                </Card.Body>
              </Card.Root>
            ))}
          </VStack>
        </VStack>
      </Container>
    );
  }

  return (
    <Container maxW='container.md' py='8'>
      <VStack gap='8' align='stretch'>
        {/* Header */}
        <VStack gap='4' textAlign='center'>
          <Heading size='xl' color='blue.solid'>
            Interview Flashcards
          </Heading>
          <HStack gap='4' wrap='wrap' justify='center'>
            <Badge colorPalette='blue' size='lg'>
              {currentIndex + 1} of {flashcards.length}
            </Badge>
            <Button
              variant='outline'
              size='sm'
              onClick={() => setShowAll(true)}
            >
              View All Cards
            </Button>
            <Button
              colorPalette='green'
              size='sm'
              onClick={() => setIsAddModalOpen(true)}
            >
              <PlusIcon />
              Add New Card
            </Button>
          </HStack>
        </VStack>

        {/* Flashcard */}
        <Box minH='400px' position='relative' perspective='1000px'>
          <Card.Root
            height='100%'
            minH='400px'
            cursor='pointer'
            onClick={flipCard}
            variant='elevated'
            _hover={{ transform: 'scale(1.02)' }}
            transition='all 0.2s'
            bg={isFlipped ? 'green.subtle' : 'blue.subtle'}
            borderColor={isFlipped ? 'green.emphasized' : 'blue.emphasized'}
            borderWidth='2px'
          >
            <Card.Body
              display='flex'
              alignItems='center'
              justifyContent='center'
              p='8'
            >
              <VStack gap='6' textAlign='center' w='100%'>
                <Badge colorPalette={isFlipped ? 'green' : 'blue'} size='lg'>
                  {isFlipped ? 'Answer' : 'Question'}
                </Badge>

                <Text
                  textStyle='lg'
                  lineHeight='tall'
                  color='fg'
                  fontWeight={isFlipped ? 'normal' : 'semibold'}
                >
                  {isFlipped ? currentCard.answer : currentCard.question}
                </Text>

                {!isFlipped && (
                  <Text color='fg.muted' textStyle='sm' fontStyle='italic'>
                    Click to reveal answer
                  </Text>
                )}
              </VStack>
            </Card.Body>
          </Card.Root>
        </Box>

        {/* Navigation Controls */}
        <HStack justify='center' gap='4' wrap='wrap'>
          <IconButton
            onClick={prevCard}
            disabled={currentIndex === 0}
            variant='outline'
            colorPalette='gray'
            aria-label='Previous card'
          >
            <ChevronLeftIcon />
          </IconButton>

          <Button
            onClick={flipCard}
            colorPalette={isFlipped ? 'green' : 'blue'}
            variant='solid'
            size='lg'
          >
            {isFlipped ? 'Show Question' : 'Show Answer'}
          </Button>

          <IconButton
            onClick={nextCard}
            disabled={currentIndex === flashcards.length - 1}
            variant='outline'
            colorPalette='gray'
            aria-label='Next card'
          >
            <ChevronRightIcon />
          </IconButton>
        </HStack>

        {/* Additional Controls */}
        <HStack justify='center' gap='4' wrap='wrap'>
          <Button onClick={resetCards} variant='outline' colorPalette='orange'>
            <RotateCcwIcon />
            Reset to Start
          </Button>

          <Text color='fg.muted' textStyle='sm'>
            Arrow keys to navigate, spacebar/enter to flip, Cmd+R to reset,
            Cmd+N to add card
          </Text>
        </HStack>

        {/* Progress indicator */}
        <Box w='100%' bg='bg.muted' h='2' rounded='full' overflow='hidden'>
          <Box
            h='100%'
            bg='blue.solid'
            w={`${((currentIndex + 1) / flashcards.length) * 100}%`}
            transition='width 0.3s ease'
          />
        </Box>
      </VStack>

      {/* Add New Card Modal */}
      <Dialog.Root
        open={isAddModalOpen}
        onOpenChange={(details) => setIsAddModalOpen(details.open)}
      >
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content maxW='md'>
              <Dialog.Header>
                <Dialog.Title>Add New Flashcard</Dialog.Title>
              </Dialog.Header>
              <Dialog.Body pb='4'>
                <Stack gap='4'>
                  <Field.Root>
                    <Field.Label>Question</Field.Label>
                    <Textarea
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      placeholder='Enter your interview question here...'
                      resize='vertical'
                      minH='100px'
                    />
                  </Field.Root>
                  <Field.Root>
                    <Field.Label>Answer</Field.Label>
                    <Textarea
                      value={newAnswer}
                      onChange={(e) => setNewAnswer(e.target.value)}
                      placeholder='Enter the answer here...'
                      resize='vertical'
                      minH='120px'
                    />
                  </Field.Root>
                </Stack>
              </Dialog.Body>
              <Dialog.Footer>
                <Dialog.ActionTrigger asChild>
                  <Button
                    variant='outline'
                    onClick={() => {
                      setNewQuestion('');
                      setNewAnswer('');
                      setIsAddModalOpen(false);
                    }}
                  >
                    Cancel
                  </Button>
                </Dialog.ActionTrigger>
                <Button
                  colorPalette='green'
                  onClick={addNewCard}
                  disabled={!newQuestion.trim() || !newAnswer.trim()}
                >
                  Add Card
                </Button>
              </Dialog.Footer>
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </Container>
  );
}

export default App;
