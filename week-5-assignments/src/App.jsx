import { lazy, Suspense, useEffect, useState } from "react";

const Accordion = lazy(() => import("./components/Accordion.js"));
const AutocompleteSearch = lazy(() => import("./components/autocompleteSearch.js"));
const BmiCalculator = lazy(() => import("./components/BMICalculater.js"));
const CharacterCounter = lazy(() => import("./components/ characterCounter.js"));
const CommentSection = lazy(() => import("./components/commentSection.js"));
const CountdownTimer = lazy(() => import("./components/countdownTimer.js"));
const Counter = lazy(() => import("./components/counter.js"));
const DigitalClock = lazy(() => import("./components/digitalClock.js"));
const ExpandableText = lazy(() => import("./components/expandableText.js"));
const ExpenseTracker = lazy(() => import("./components/expenseTracker.js"));
const ImageCarousel = lazy(() => import("./components/imageCarousel.js"));
const ModalDialog = lazy(() => import("./components/modalDialog.js"));
const MultiStepForm = lazy(() => import("./components/multiStepForm.js"));
const OtpInput = lazy(() => import("./components/otpInput.js"));
const Pagination = lazy(() => import("./components/pagination.js"));
const PasswordVisibilityToggle = lazy(() => import("./components/passwordVisibilityToggle.js"));
const QuizApp = lazy(() => import("./components/quizApp.js"));
const RandomColorGenerator = lazy(() => import("./components/randomColorGenerator.js"));
const ShoppingCart = lazy(() => import("./components/shoppingCart.js"));
const SortableTable = lazy(() => import("./components/sortableTable.js"));
const StarRating = lazy(() => import("./components/starRating.js"));
const TabsComponent = lazy(() => import("./components/tabsComponent.js"));
const TemperatureConverter = lazy(() => import("./components/temperatureConverter.js"));
const TicTacToe = lazy(() => import("./components/ticTacToe.js"));
const TipCalculator = lazy(() => import("./components/tipCalculator.js"));
const TodoList = lazy(() => import("./components/todoList.js"));
const ToggleSwitch = lazy(() => import("./components/toggleSwitch.js"));
const TrafficLight = lazy(() => import("./components/TrafficLight.js"));
const TransferList = lazy(() => import("./components/transferList.js"));
const WordCounter = lazy(() => import("./components/wordCounter.js"));

const routes = [
  ["counter", "Counter", Counter], ["accordion", "Accordion", Accordion],
  ["autocomplete", "Autocomplete Search", AutocompleteSearch], ["bmi", "BMI Calculator", BmiCalculator],
  ["character-counter", "Character Counter", CharacterCounter], ["comments", "Comment Section", CommentSection],
  ["countdown", "Countdown Timer", CountdownTimer], ["clock", "Digital Clock", DigitalClock],
  ["expandable-text", "Expandable Text", ExpandableText], ["expenses", "Expense Tracker", ExpenseTracker],
  ["carousel", "Image Carousel", ImageCarousel], ["modal", "Modal Dialog", ModalDialog],
  ["multi-step-form", "Multi-step Form", MultiStepForm], ["otp", "OTP Input", OtpInput],
  ["pagination", "Pagination", Pagination], ["password-toggle", "Password Visibility", PasswordVisibilityToggle],
  ["quiz", "Quiz App", QuizApp], ["random-color", "Random Color Generator", RandomColorGenerator],
  ["shopping-cart", "Shopping Cart", ShoppingCart], ["sortable-table", "Sortable Table", SortableTable],
  ["star-rating", "Star Rating", StarRating], ["tabs", "Dynamic Tabs", TabsComponent],
  ["temperature", "Temperature Converter", TemperatureConverter], ["tic-tac-toe", "Tic Tac Toe", TicTacToe],
  ["tip-calculator", "Tip Calculator", TipCalculator], ["todo-list", "Todo List", TodoList],
  ["toggle-switch", "Toggle Switch", ToggleSwitch], ["traffic-light", "Traffic Light", TrafficLight],
  ["transfer-list", "Transfer List", TransferList], ["word-counter", "Word Counter", WordCounter]
].map(([path, label, Component]) => ({ path, label, Component }));

const getPath = () => window.location.hash.replace(/^#\/?/, "") || routes[0].path;

export default function App() {
  const [path, setPath] = useState(getPath);

  useEffect(() => {
    const onHashChange = () => setPath(getPath());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const route = routes.find((item) => item.path === path) ?? routes[0];
  const { Component } = route;

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-heading">
          <p>week 5 assignment</p>
          <h1>Machine Coding</h1>
        </div>
        <nav aria-label="Assignment navigation">
          {routes.map((item) => (
            <a key={item.path} href={`#/${item.path}`} className={item.path === route.path ? "active" : ""}>
              {item.label}
            </a>
          ))}
        </nav>
      </aside>
      <main className="content">
        <header className="content-header">
          <p>React assignment</p>
          <h2>{route.label}</h2>
        </header>
        <section className="component-panel" aria-label={route.label}>
          <Suspense fallback={<p className="loading">Loading component…</p>}>
            <Component key={route.path} />
          </Suspense>
        </section>
      </main>
    </div>
  );
}
