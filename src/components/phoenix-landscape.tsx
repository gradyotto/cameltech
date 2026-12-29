export function PhoenixLandscape() { return (
          <svg aria-hidden="true" viewBox="0 0 1440 155" width="1440" height="155" preserveAspectRatio="none">
            <circle cx="310" cy="117" r="74" fill="#ffca87" />
            <path
              fill="#f1c3a4"
              d="M0 105L130 57 183 91 250 86 346 121 506 63 532 66 633 10 675 24 708 62 799 86 870 51 903 54 973 99 1111 122 1273 67 1440 103V155H0Z"
            />
            <path
              fill="#9cb7cc"
              d="M0 80Q140 125 290 120L405 83 450 93 589 127 763 107 841 81 922 98 988 71 1090 89 1151 80 1304 126 1440 77V155H0Z"
            />
            <path
              fill="#315e87"
              d="M0 105Q160 120 280 148Q450 113 738 146Q1000 120 1190 136L1440 92V155H0Z"
            />
            {[100, 1325, 1360].map((x, i) => (
              <path
                key={x}
                transform={"translate(" + x + " 132) scale(" + (i === 2 ? 0.54 : 1) + ")"}
                d="M0 0V-83M0 -35Q-22 -35 -22 -48V-60M0 -52Q19 -52 19 -66V-73"
                stroke="#315e87"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
              />
            ))}
          </svg>
); }
